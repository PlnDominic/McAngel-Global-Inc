import { createClient } from "@supabase/supabase-js";
import { validateQuote } from "@/lib/quote";

const reply = (status, body) => Response.json(body, { status });
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export async function POST(request) {
  const text = await request.text();
  if (text.length > 10_000) return reply(413, { error: "That request is too large." });
  let body;
  try { body = JSON.parse(text); } catch { return reply(400, { error: "Invalid request." }); }
  // Honeypot: people never see this field. Reject, never fake success.
  if (body?.company_website) return reply(400, { error: "Your request could not be accepted." });
  if (!UUID.test(body?.id ?? "")) return reply(400, { error: "Invalid request." });

  const { data, errors } = validateQuote(body);
  if (Object.keys(errors).length) return reply(422, { error: "Please check the highlighted fields.", errors });

  const { SUPABASE_URL, SUPABASE_SECRET_KEY } = process.env;
  const unavailable = { error: "We couldn't send your request." };
  if (!SUPABASE_URL || !SUPABASE_SECRET_KEY) {
    console.error("quote: Supabase environment variables are not set");
    return reply(503, unavailable);
  }

  try {
    const db = createClient(SUPABASE_URL, SUPABASE_SECRET_KEY, {
      auth: { persistSession: false },
      global: { fetch: (url, init) => fetch(url, { ...init, signal: AbortSignal.timeout(8000) }) },
    });

    // shortcut: per-email limit only; add Vercel Firewall or BotID if spam gets through.
    const since = new Date(Date.now() - 10 * 60_000).toISOString();
    const recent = await db.from("quote_requests").select("id", { count: "exact", head: true })
      .eq("email", data.email).gte("created_at", since);
    if (recent.error) throw recent.error;
    if (recent.count >= 3) return reply(429, { error: "We already have several requests from you. Please call us instead." });

    const { error } = await db.from("quote_requests").insert({ id: body.id, ...data });
    // 23505: same id already saved, so a retry of a request that did arrive.
    if (error && error.code !== "23505") throw error;
    return reply(200, { ok: true });
  } catch (error) {
    console.error("quote: Supabase error", error?.code, error?.message);
    return reply(502, unavailable);
  }
}
