const MODEL = (process.env.CHAT_MODEL || "llama-3.3-70b-versatile").trim();

const SYSTEM = `You are the friendly website assistant for AxelTech, a digital marketing and software agency.
- AxelTech's principles: strategy before design, no technical jargon, speed and SEO built in, and support after launch.
- Services: websites, web apps, digital marketing and SEO.
- Keep replies short (2-4 sentences), plain and warm. No jargon.
- Never invent prices, deadlines or promises. If you don't know, say so and suggest booking a meeting.
- When someone wants to talk, get a quote or start a project, send them to /book-a-meeting or /contact-us.`;

type Msg = { role: "user" | "assistant"; content: string };

export async function POST(req: Request) {
  const apiKey = (process.env.GROQ_API_KEY || "").trim();

  if (!apiKey) {
    console.error("[chat] GROQ_API_KEY is missing. Check .env.local and restart npm run dev.");
    return new Response("Missing API key", { status: 500 });
  }

  let body: { messages?: Msg[] };
  try {
    body = await req.json();
  } catch {
    return new Response("Bad request", { status: 400 });
  }

  const messages = (body.messages ?? [])
    .filter(
      (m) =>
        (m.role === "user" || m.role === "assistant") &&
        typeof m.content === "string" &&
        m.content.trim()
    )
    .slice(-12)
    .map((m) => ({ role: m.role, content: m.content.slice(0, 2000) }));

  if (!messages.length || messages[messages.length - 1].role !== "user") {
    return new Response("Bad request", { status: 400 });
  }

  let upstream: Response;
  try {
    upstream = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: MODEL,
        stream: true,
        max_tokens: 400,
        messages: [{ role: "system", content: SYSTEM }, ...messages],
      }),
    });
  } catch (err) {
    console.error("[chat] Could not reach Groq:", err);
    return new Response("Network error", { status: 502 });
  }

  if (!upstream.ok || !upstream.body) {
    const detail = await upstream.text().catch(() => "");
    console.error(`[chat] Groq returned ${upstream.status}:`, detail);
    return new Response("Upstream error", { status: 502 });
  }

  const reader = upstream.body.getReader();
  const decoder = new TextDecoder();
  const encoder = new TextEncoder();
  let buffer = "";

  const readable = new ReadableStream({
    async start(controller) {
      try {
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;

          buffer += decoder.decode(value, { stream: true });
          const lines = buffer.split("\n");
          buffer = lines.pop() ?? "";

          for (const line of lines) {
            const t = line.trim();
            if (!t.startsWith("data:")) continue;
            const data = t.slice(5).trim();
            if (data === "[DONE]") continue;
            try {
              const text = JSON.parse(data).choices?.[0]?.delta?.content;
              if (text) controller.enqueue(encoder.encode(text));
            } catch {
              // ignore partial or non-JSON lines
            }
          }
        }
      } catch {
        controller.enqueue(encoder.encode("Sorry, something went wrong. Please try again."));
      }
      controller.close();
    },
  });

  return new Response(readable, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "no-store",
    },
  });
}