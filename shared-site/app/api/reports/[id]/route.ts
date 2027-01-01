import { env } from "cloudflare:workers";
import { and, eq } from "drizzle-orm";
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
  if (body.status !== "In review" && body.status !== "Approved" && body.status !== "Resolved") {
    return Response.json({ error: "Invalid status" }, { status: 400 });
  }
  const previous = { "In review": "Open", Approved: "In review", Resolved: "Approved" }[body.status];
  try {
    const [row] = await getDb().update(reports).set({ status: String(body.status) }).where(and(eq(reports.id, id), eq(reports.status, previous))).returning({ id: reports.id });
    if (!row) return Response.json({ error: "Refresh the board and check the current step" }, { status: 409 });
    return Response.json({ id: row.id, status: body.status });
  } catch { return Response.json({ error: "Unable to update report" }, { status: 503 }); }
}


export async function DELETE(request: Request, context: { params: Promise<{ id: string }> }) {
  const user = await getChatGPTUser();
  if (!user || user.email.toLowerCase() !== env.CIVICFIX_ADMIN_EMAIL?.toLowerCase()) {
    return Response.json({ error: "Reviewer access required" }, { status: 403 });
  }
  if (request.headers.get("origin") !== new URL(request.url).origin ||
      request.headers.get("content-type") !== "application/json") {
    return Response.json({ error: "Invalid request" }, { status: 403 });
  }
  const id = Number((await context.params).id);
  const body = await request.json().catch(() => null);
  if (!Number.isSafeInteger(id) || id < 1 || typeof body?.title !== "string" || !body.title.startsWith("TEST ONLY")) {
    return Response.json({ error: "Expected a test report" }, { status: 400 });
  }
  try {
    const [removed] = await getDb().delete(reports).where(and(
      eq(reports.id, id), eq(reports.title, body.title), eq(reports.status, "Resolved"),
      eq(reports.authorId, user.userId)
    )).returning({ id: reports.id });
    return new Response(null, { status: removed ? 204 : 409 });
  } catch {
    return Response.json({ error: "Cleanup failed" }, { status: 503 });
  }
}
