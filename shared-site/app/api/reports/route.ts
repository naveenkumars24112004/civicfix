import { desc, lt, sql } from "drizzle-orm";
import { getDb } from "../../../db";
import { reports } from "../../../db/schema";
import { getChatGPTUser } from "../../chatgpt-auth";

export const dynamic = "force-dynamic";
const categories = ["Streetlight", "Waste", "Road safety", "Water leak", "Accessibility", "Other"];
const contact = /\b[\w.+-]+@[\w.-]+\.[a-z]{2,}\b|(?:\+?\d[\d\s().-]{8,}\d)/i;
const clean = (value: unknown, max: number) => typeof value === "string" ? value.replace(/<[^>]*>/g, "").replace(/\s+/g, " ").trim().slice(0, max) : "";

export async function GET(request: Request) {
  const cursor = new URL(request.url).searchParams.get("before");
  const before = Number(cursor);
  if (cursor !== null && (!Number.isSafeInteger(before) || before < 1)) {
    return Response.json({ error: "Invalid cursor" }, { status: 400 });
  }
  try {
    const rows = await getDb().select({ id: reports.id, title: reports.title, description: reports.description, location: reports.location, area: reports.area, category: reports.category, status: reports.status, createdAt: reports.createdAt }).from(reports)
      .where(cursor ? lt(reports.id, before) : undefined)
      .orderBy(desc(reports.id)).limit(101);
    return Response.json({ reports: rows.slice(0, 100), next: rows.length > 100 ? rows[99].id : null }, { headers: { "cache-control": "no-store" } });
  } catch { return Response.json({ error: "Reports are temporarily unavailable" }, { status: 503 }); }
}

export async function POST(request: Request) {
  const user = await getChatGPTUser();
  if (!user) return Response.json({ error: "Sign in to submit a report" }, { status: 401 });
  const origin = request.headers.get("origin");
  if (origin && origin !== new URL(request.url).origin) return Response.json({ error: "Invalid request origin" }, { status: 403 });
  if (!request.headers.get("content-type")?.startsWith("application/json")) return Response.json({ error: "JSON required" }, { status: 415 });
  let payload: Record<string, unknown>;
  try { payload = await request.json(); } catch { return Response.json({ error: "Invalid JSON" }, { status: 400 }); }
  if (!payload || typeof payload !== "object" || Array.isArray(payload)) return Response.json({ error: "Expected a JSON object" }, { status: 400 });
  const title = clean(payload.title, 90), description = clean(payload.description, 500), location = clean(payload.location, 100), area = clean(payload.area, 60), category = clean(payload.category, 30);
  if (title.length < 8 || description.length < 15 || location.length < 3 || area.length < 2 || !categories.includes(category)) return Response.json({ error: "Complete every field with a valid category" }, { status: 400 });
  if (contact.test(`${title} ${description} ${location} ${area}`)) return Response.json({ error: "Remove contact details before publishing" }, { status: 400 });
  try {
    const db = getDb();
    // Count and insert in one SQLite statement so simultaneous requests share the cap.
    const row = await db.get<{ id: number }>(sql`
      INSERT INTO reports (title, description, location, area, category, author_id)
      SELECT ${title}, ${description}, ${location}, ${area}, ${category}, ${user.userId}
      WHERE (SELECT COUNT(*) FROM reports
             WHERE author_id = ${user.userId} AND created_at >= date('now')) < 3
      RETURNING id
    `);
    if (!row) return Response.json({ error: "Daily report limit reached" }, { status: 429 });
    return Response.json({ id: row.id }, { status: 201 });
  } catch { return Response.json({ error: "Unable to save report" }, { status: 503 }); }
}

