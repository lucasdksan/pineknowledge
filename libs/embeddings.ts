import { embeddingModel } from "./gemini";
import { TaskType } from "@google/generative-ai";

export async function generateEmbedding(text: string, taskType: TaskType = TaskType.RETRIEVAL_DOCUMENT) {
  const result = await embeddingModel.embedContent({
    content: { parts: [{ text }], role: "user" },
    taskType,
    outputDimensionality: 512,
} as any);
  return result.embedding.values;
}
