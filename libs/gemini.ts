import { GoogleGenerativeAI } from "@google/generative-ai";

export const genAI = new GoogleGenerativeAI(
  process.env.GEMINI_API_KEY!
);

export const chatModel = genAI.getGenerativeModel({
  model: "models/gemini-2.5-flash",
});

export const embeddingModel = genAI.getGenerativeModel({
  model: "models/text-embedding-004",
});
