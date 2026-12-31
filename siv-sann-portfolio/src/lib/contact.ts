import { profile } from "@/data/portfolio";

export type ContactMessage = { name: string; email: string; message: string };
export type SendResult = "sent" | "drafted" | "failed";

/** Posts to the form endpoint, or opens the visitor's email app when none is set. */
export async function sendMessage(data: ContactMessage): Promise<SendResult> {
  const endpoint = process.env.NEXT_PUBLIC_FORM_ENDPOINT;

  if (!endpoint) {
    const subject = encodeURIComponent(`Portfolio message from ${data.name}`);
    const body = encodeURIComponent(`${data.message}\n\n${data.name}\n${data.email}`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    return "drafted";
  }

  try {
    const res = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(data),
    });
    return res.ok ? "sent" : "failed";
  } catch {
    return "failed";
  }
}
