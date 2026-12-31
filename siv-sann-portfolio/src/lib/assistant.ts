import { profile, projects, skillGroups, timeline } from "@/data/portfolio";

export type ChatMessage = { role: "user" | "assistant"; content: string };

export const quickPrompts = [
  "What is your main tech stack?",
  "Are you available for freelance?",
  "Tell me about OnlineTest",
  "Where have you worked?",
];

const list = (items: string[]) =>
  items.length < 2 ? items.join("") : `${items.slice(0, -1).join(", ")} and ${items.at(-1)}`;

const byLevel = (level: string) =>
  skillGroups.flatMap((g) => g.skills.filter((s) => s.level === level).map((s) => s.name));

const has = (text: string, words: string[]) =>
  words.some((w) => new RegExp(`(^|[^a-z0-9])${w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}`, "i").test(text));

const projectWords: Record<string, string[]> = {
  onlinetest: ["onlinetest", "online test", "exam", "qr"],
  "telegram-autoreply": ["telegram", "auto-reply", "autoreply", "bot"],
  "cleaning-follow-up": ["cleaning", "supabase"],
  "unique-ring": ["ring", "relationship"],
  "weather-dashboard": ["weather", "forecast"],
  "computer-shop": ["computer"],
  "inventory-management": ["inventory", "stock", "warehouse"],
  ecommerce: ["store", "shop", "e-commerce", "ecommerce"],
};

/** Answers from the profile data, with no network call. */
export function answerLocally(question: string): string {
  const q = question.toLowerCase();

  const project =
    projects.find((p) => has(q, [p.title.toLowerCase()])) ?? projects.find((p) => has(q, projectWords[p.slug] ?? []));
  if (project) {
    const link = project.demoUrl ?? project.repoUrl;
    return `${project.title}: ${[project.summary, ...(project.details ?? [])].join(" ")} Built with ${list(project.stack)}.${link ? ` See it at ${link}` : " Ask me for a walkthrough if you'd like to see it running."}`;
  }

  if (has(q, ["available", "availability", "freelance", "hire", "hiring", "open to", "job"])) {
    return profile.available
      ? `${profile.availabilityDetail} You can reach me at ${profile.email}.`
      : "I'm not taking on new work right now, but you're welcome to write.";
  }

  if (has(q, ["cv", "resume", "résumé"])) {
    return "You can download my CV with the button at the top of the page.";
  }

  if (has(q, ["contact", "email", "reach", "linkedin", "message you"])) {
    return `Email is best: ${profile.email}. The contact form at the bottom of the page works too.`;
  }

  const skill = skillGroups
    .flatMap((g) => g.skills)
    .find((s) =>
      s.name.toLowerCase().split(/ & | \/ /).some((n) => has(q, [n, n.replace(/ css| 3|\.js|\d$/g, "")])),
    );
  if (skill) {
    const level = {
      Daily: "I use it every day",
      Confident: "I'm confident with it",
      Learning: "I'm still learning it",
    }[skill.level];
    return `${skill.name}: ${level}. Where I've used it: ${skill.usedFor}.`;
  }

  const groupWords: Record<string, string[]> = {
    ai: ["ai", "agent", "llm"],
    frontend: ["frontend", "front-end", "front end", "ui"],
    backend: ["backend", "back-end", "back end", "api", "database"],
    devops: ["devops", "deploy", "server", "hosting"],
  };
  const group = skillGroups.find((g) => has(q, groupWords[g.id]));
  if (group) {
    return `${group.title}: ${list(group.skills.map((s) => `${s.name} (${s.level.toLowerCase()})`))}.`;
  }

  if (has(q, ["teach", "instructor", "npic", "student"])) {
    const r = timeline[1];
    return `${r.summary} ${r.details.join(" ")}`;
  }

  if (has(q, ["work", "experience", "career", "intern", "cksn", "background"])) {
    return timeline.slice(0, 2).map((r) => `${r.title}, ${r.place} (${r.period}). ${r.summary}`).join("\n\n");
  }

  if (has(q, ["stack", "skill", "tech", "language", "framework", "good at"])) {
    return `Every day I use ${list(byLevel("Daily"))}. I'm also confident with ${list(byLevel("Confident"))}, and I'm learning ${list(byLevel("Learning"))}.`;
  }

  if (has(q, ["project", "built", "build", "portfolio"])) {
    return `Here are the main ones: ${list(projects.map((p) => p.title))}. Ask about any of them by name.`;
  }

  if (has(q, ["stud", "degree", "education", "school", "pnc"])) {
    return `I studied web development at Passerelles Numériques Cambodia, class of 2026. ${timeline[3].details.join(" ")}`;
  }

  if (has(q, ["goal", "future", "five year", "plan"])) return profile.goal;
  if (has(q, ["where", "location", "based", "live"])) return `I'm based in ${profile.location}.`;
  if (has(q, ["hi", "hello", "hey"])) return "Hello! Ask about my skills, projects, experience or availability.";

  return `I don't have an answer for that here. I can tell you about my skills, projects, experience or availability, or you can email me at ${profile.email}.`;
}

/** Asks the API route when it is switched on, and falls back to local answers if it fails. */
export async function ask(history: ChatMessage[]): Promise<string> {
  const question = history.at(-1)?.content ?? "";

  if (process.env.NEXT_PUBLIC_AI_CHAT === "1") {
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: history }),
      });
      if (res.ok) return ((await res.json()) as { reply: string }).reply;
    } catch {
      // Fall through to the local answer.
    }
  }

  await new Promise((r) => setTimeout(r, 450));
  return answerLocally(question);
}
