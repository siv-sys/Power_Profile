import { NextResponse } from "next/server";
import { profile, projects, skillGroups, timeline } from "@/data/portfolio";
import type { ChatMessage } from "@/lib/assistant";

const MAX_CHARS = 500;
const MAX_TURNS = 8;
const LIMIT = 15;
const WINDOW_MS = 10 * 60 * 1000;

// Per-instance limiter. Put a shared store (Redis, Upstash) behind this if you get real traffic.
const hits = new Map<string, number[]>();

function isLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > LIMIT;
}

const system = `You are the résumé assistant on ${profile.name}'s portfolio site. Speak in the first person as the site's assistant for ${profile.name}, in two to four plain sentences without markdown.
Answer only from the JSON below. If the answer is not there, say so and suggest emailing ${profile.email}. Never invent employers, dates, numbers, prices or commitments. Politely decline anything unrelated to ${profile.name}'s work. Reply in the visitor's language.

${JSON.stringify({ profile, projects, skillGroups, timeline })}`;

function parseMessages(body: unknown): ChatMessage[] | null {
  const raw = (body as { messages?: unknown } | null)?.messages;
  if (!Array.isArray(raw)) return null;
  const clean = raw
    .slice(-MAX_TURNS)
    .filter(
      (m): m is ChatMessage =>
        (m?.role === "user" || m?.role === "assistant") && typeof m?.content === "string" && m.content.trim() !== "",
    )
    .map((m) => ({ role: m.role, content: m.content.slice(0, MAX_CHARS) }));
  while (clean[0]?.role === "assistant") clean.shift();
  return clean.at(-1)?.role === "user" ? clean : null;
}

export async function POST(req: Request) {
  const key = process.env.ANTHROPIC_API_KEY;
  if (!key) return NextResponse.json({ error: "Chat is not configured" }, { status: 503 });

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "unknown";
  if (isLimited(ip)) return NextResponse.json({ error: "Too many questions, try again later" }, { status: 429 });

  const messages = parseMessages(await req.json().catch(() => null));
  if (!messages) return NextResponse.json({ error: "Invalid messages" }, { status: 400 });

  try {
    const res = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: { "content-type": "application/json", "x-api-key": key, "anthropic-version": "2023-06-01" },
      body: JSON.stringify({
        model: process.env.ANTHROPIC_MODEL || "claude-haiku-5-5",
        max_tokens: 400,
        system,
        messages,
      }),
      signal: AbortSignal.timeout(20_000),
    });
    if (!res.ok) throw new Error(`Upstream ${res.status}`);

    const data = (await res.json()) as { content: { type: string; text?: string }[] };
    const reply = data.content.map((b) => (b.type === "text" ? b.text : "")).join("").trim();
    if (!reply) throw new Error("Empty reply");
    return NextResponse.json({ reply });
  } catch (error) {
    console.error("chat failed", error);
    return NextResponse.json({ error: "Chat is unavailable" }, { status: 502 });
  }
}
