import * as pdfjs from "pdfjs-dist/legacy/build/pdf.mjs";
import path from "path";
import { pathToFileURL } from "url";

export async function extractPdfText(data: Uint8Array) {
  // Configuração para ambiente Node.js no Next.js
  if (typeof window === "undefined") {
    const workerPath = path.join(process.cwd(), "node_modules", "pdfjs-dist", "legacy", "build", "pdf.worker.mjs");
    // @ts-ignore
    pdfjs.GlobalWorkerOptions.workerSrc = pathToFileURL(workerPath).toString();
  }

  const loadingTask = pdfjs.getDocument({ 
    data,
    useWorkerFetch: false,
    isEvalSupported: false,
    useSystemFonts: true,
  });
  const pdf = await loadingTask.promise;

  let fullText = "";

  for (let pageNum = 1; pageNum <= pdf.numPages; pageNum++) {
    const page = await pdf.getPage(pageNum);
    const content = await page.getTextContent();

    const pageText = content.items
      .map((item: any) => item.str)
      .join(" ");

    fullText += pageText + "\n";
  }

  return fullText;
}
