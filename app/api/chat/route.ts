import { generateEmbedding } from "@/libs/embeddings";
import { chatModel } from "@/libs/gemini";
import { index } from "@/libs/pinecone";
import { TaskType } from "@google/generative-ai";

export async function POST(req: Request) {
    const { question } = await req.json();

    const embedding = await generateEmbedding(question, TaskType.RETRIEVAL_QUERY);

    const result = await index.query({
        vector: embedding,
        topK: 5,
        includeMetadata: true,
    });

    const context = result.matches
        .map(match => match.metadata?.text)
        .join('\n');

    const prompt = `
Você é um assistente de perguntas e respostas.

REGRAS:
- Responda SOMENTE à pergunta.
- Use APENAS informações presentes no contexto.
- NÃO faça resumo do documento.
- NÃO liste tópicos.
- NÃO explique o documento inteiro.
- Se a resposta não estiver no contexto, responda exatamente:
  "Não encontrei essa informação no documento."

CONTEXTO:
${context}

PERGUNTA:
${question}

RESPOSTA (direta e objetiva):
`;

    const response = await chatModel.generateContent(prompt);

    return Response.json({
        answer: response.response.text(),
    });
}
