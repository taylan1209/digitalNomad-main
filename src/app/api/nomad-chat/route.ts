import { nomadKnowledgeBase, type LocaleCode } from "@/data/nomadChatContent";
import { NextResponse } from "next/server";

type ClientMessage = {
  role: "user" | "assistant";
  content: string;
};

type OpenAIChatResponse = {
  error?: {
    message?: string;
  };
  choices?: Array<{
    message?: {
      content?: string;
    };
  }>;
};

export async function POST(req: Request) {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      { error: "Missing OPENAI_API_KEY in environment." },
      { status: 500 }
    );
  }

  let body: { messages?: ClientMessage[]; language?: LocaleCode };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const { messages, language = "en" } = body;

  if (!messages || !Array.isArray(messages) || messages.length === 0) {
    return NextResponse.json(
      { error: "At least one message is required." },
      { status: 400 }
    );
  }

  const languageLabel =
    language === "tr" ? "Turkish" : language === "ru" ? "Russian" : "English";

  const systemPrompt = `
You are Digital Nomad Türkiye's virtual assistant.
- Respond only in ${languageLabel} and continue the conversation in that language.
- Keep answers concise (2-5 sentences), practical, and anchored to the official Digital Nomad Türkiye guidance.
- Stay within the Digital Nomad Identification Certificate, visa, and residence topics; politely steer back if asked about something unrelated.

Knowledge base:
${nomadKnowledgeBase}
`.trim();

  const chatMessages = [
    { role: "system" as const, content: systemPrompt },
    ...messages.map((m) => ({
      role: m.role,
      content: m.content,
    })),
  ];

  try {
    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages: chatMessages,
        temperature: 0.2,
        max_tokens: 350,
      }),
    });

    const data = (await response.json().catch(() => null)) as
      | OpenAIChatResponse
      | string
      | null;

    if (!response.ok) {
      const message =
        (typeof data === "object" && data !== null ? data.error?.message : undefined) ||
        (typeof data === "string" ? data : "") ||
        `OpenAI error ${response.status}`;
      return NextResponse.json({ error: message }, { status: response.status });
    }

    const reply =
      typeof data === "object" && data !== null
        ? data.choices?.[0]?.message?.content?.trim()
        : undefined;

    if (!reply) {
      return NextResponse.json(
        { error: "No reply returned from OpenAI." },
        { status: 500 }
      );
    }

    return NextResponse.json({ reply });
  } catch (error) {
    const reason =
      error instanceof Error ? error.message : "Unknown error calling OpenAI.";
    return NextResponse.json({ error: reason }, { status: 500 });
  }
}
