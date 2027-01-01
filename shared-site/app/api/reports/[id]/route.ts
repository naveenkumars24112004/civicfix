import { env } from "cloudflare:workers";
import { eq } from "drizzle-orm";
import { getChatGPTUser } from "../../../chatgpt-auth";
import { getDb } from "../../../../db";
import { reports } from "../../../../db/schema";

export const dynamic = "force-dynamic";

export async function PATCH(request: Request, context: { params: Promise<{ id: string }> }) {
  const user = await getChatGPTUser();
  if (!user || user.email.toLowerCase() !== env.CIVICFIX_ADMIN_EMAIL?.toLowerCase()) {
    return Response.json({ error: "Reviewer access required" }, { status: 403 });
  }
  const origin = request.headers.get("origin");
  if (origin && origin !== new URL(request.url).origin) return Response.json({ error: "Invalid request origin" }, { status: 403 });
  if (!request.headers.get("content-type")?.startsWith("application/json")) return Response.json({ error: "JSON required" }, { status: 415 });
  const { id: rawId } = await context.params;
  const id = Number(rawId);
  if (!Number.isSafeInteger(id) || id < 1) return Response.json({ error: "Invalid report ID" }, { status: 400 });
  let body: { status?: unknown };
  try { body = await request.json(); } catch { return Response.json({ error: "Invalid JSON" }, { status: 400 }); }
  if (!body || typeof body !== "object" || Array.isArray(body)) return Response.json({ error: "Expected a JSON object" }, { status: 400 });
  if (!["Open", "In review", "Resolved"].includes(typeof body.status === "string" ? body.status : "")) {
    return Response.json({ error: "Invalid report status" }, { status: 400 });
  }
  try {
    const [row] = await getDb().update(reports).set({ status: String(body.status) }).where(eq(reports.id, id)).returning({ id: reports.id });
    if (!row) return Response.json({ error: "Report not found" }, { status: 404 });
    return Response.json({ id: row.id, status: body.status });
  } catch { return Response.json({ error: "Unable to update report" }, { status: 503 }); }
}

