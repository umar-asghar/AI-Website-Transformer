import OpenAI from "openai";

type OpenAIErrorLike = Error & {
  status?: number;
  code?: string;
  type?: string;
  request_id?: string;
};

export function getOpenAIConfigSummary() {
  const apiKey = process.env.OPENAI_API_KEY || "";
  const model = process.env.OPENAI_MODEL || "gpt-4.1-mini";

  return {
    hasApiKey: Boolean(apiKey),
    apiKeyPrefix: apiKey ? `${apiKey.slice(0, 7)}...` : null,
    model
  };
}

export function createOpenAIClient() {
  const apiKey = process.env.OPENAI_API_KEY;

  if (!apiKey) {
    throw new Error("OPENAI_API_KEY is not configured.");
  }

  return new OpenAI({ apiKey });
}

export function formatOpenAIError(error: unknown) {
  const fallback = {
    status: 500,
    error: "Something went wrong while calling OpenAI."
  };

  if (!(error instanceof Error)) {
    return fallback;
  }

  const apiError = error as OpenAIErrorLike;
  const status = typeof apiError.status === "number" ? apiError.status : 500;
  const code = apiError.code || "unknown_error";
  const type = apiError.type || "openai_error";

  let hint: string | undefined;

  if (status === 429) {
    hint =
      "This usually means the API key's project/org has no active API billing, no available budget, or you changed .env.local without restarting the dev server.";
  } else if (status === 401) {
    hint = "The API key is invalid for the current project or organization.";
  } else if (status === 404) {
    hint = "The configured model may not be available to this API project.";
  }

  return {
    status,
    error: error.message,
    code,
    type,
    requestId: apiError.request_id,
    hint
  };
}
