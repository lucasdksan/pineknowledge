import { chunkText } from "@/libs/chunk";
import { generateEmbedding } from "@/libs/embeddings";
import { extractPdfText } from "@/libs/pdf";
import { index } from "@/libs/pinecone";

export async function POST(req: Request) {
    const formData = await req.formData();
    const file = formData.get("file") as File;

    if (!file) {
        return Response.json(
            { error: "Arquivo não enviado" },
            { status: 400 }
        );
    }

    if (file.type !== "application/pdf") {
        return Response.json(
            { error: "Arquivo não é PDF" },
            { status: 400 }
        );
    }

    const arrayBuffer = await file.arrayBuffer();
    const uint8Array = new Uint8Array(arrayBuffer);

    const text = await extractPdfText(uint8Array);
    const chunks = chunkText(text);

    const vectors = await Promise.all(
        chunks.map(async (chunk, i) => ({
            id: `${file.name}-${i}`,
            values: await generateEmbedding(chunk),
            metadata: {
                text: chunk,
                source: file.name,
            },
        }))
    );

    await index.upsert(vectors);

    return Response.json({
        success: true,
        chunks: vectors.length,
    });
}
