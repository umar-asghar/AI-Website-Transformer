import { NextResponse } from "next/server";
import { createOpenAIClient, formatOpenAIError, getOpenAIConfigSummary } from "@/lib/openai-debug";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json({
    ok: true,
    config: getOpenAIConfigSummary(),
    message: "Use POST on this endpoint to run a tiny OpenAI test call."
  });
}

export async function POST() {
  try {
    const config = getOpenAIConfigSummary();
    const client = createOpenAIClient();

    const response = await client.responses.create({
      model: config.model,
      input: "Reply with the single word ok.",
      max_output_tokens: 5
    });

    return NextResponse.json({
      ok: true,
      config,
      outputText: response.output_text
    });
  } catch (error) {
    const formatted = formatOpenAIError(error);

    return NextResponse.json(
      {
        ok: false,
        config: getOpenAIConfigSummary(),
        ...formatted
      },
      { status: formatted.status }
    );
  }
}
