import OpenAI from "openai";
import { readKeyOrThrow } from "./getEnv.js";

const client = new OpenAI({
  apiKey: readKeyOrThrow("OPENAI_API_KEY"),
  baseURL: readKeyOrThrow("OPENAI_BASE_URL"),
  defaultQuery: {
    "api-version": readKeyOrThrow("OPENAI_API_VERSION"),
  },
  defaultHeaders: {
    "api-key": readKeyOrThrow("OPENAI_API_KEY"),
  },
});

export async function embedd(input: string): Promise<number[]> {
  const response = await client.embeddings.create({
    model: readKeyOrThrow("OPENAI_EMBEDDING_MODEL"),
    input: input,
  });
  if (!response?.data) {
    return [];
  }
  return response.data[0]?.embedding;
}
