"use client";

import React, { useState } from "react";
import { FileUp, FileText, CheckCircle2, Trash2, AlertCircle } from "lucide-react";
import { KnowledgeDocument } from "@/types";

export const KnowledgeManager: React.FC = () => {
  const [docs, setDocs] = useState<KnowledgeDocument[]>([]);
  const [isUploading, setIsUploading] = useState(false);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    
    try {
      const formData = new FormData();
      formData.append("file", file);

      const response = await fetch("/api/upload-pdf", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        throw new Error("Falha no upload");
      }

      const data = await response.json();

      if (data.success) {
        const newDoc: KnowledgeDocument = {
          id: Date.now().toString(),
          name: file.name,
          size: `${(file.size / (1024 * 1024)).toFixed(1)} MB`,
          status: "indexed",
          uploadedAt: new Date()
        };
        setDocs(prev => [newDoc, ...prev]);
      }
    } catch (error) {
      console.error(error);
      alert("Erro ao enviar o arquivo.");
    } finally {
      setIsUploading(false);
      // Reset input
      e.target.value = "";
    }
  };

  const removeDoc = (id: string) => {
    setDocs(docs.filter(d => d.id !== id));
  };

  return (
    <div className="flex-1 max-w-4xl mx-auto p-8 w-full">
      <div className="mb-10 text-center">
        <h2 className="text-3xl font-bold text-white mb-2">Base de Conhecimento</h2>
        <p className="text-gray-400">Envie PDFs para indexar no Pinecone e treinar seu assistente.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Upload Section */}
        <div className="bg-[#1a1a1a] rounded-2xl border-2 border-dashed border-[#2d2d2d] p-8 flex flex-col items-center justify-center text-center hover:border-gray-500 transition-colors">
          <div className="bg-blue-600/10 p-4 rounded-full mb-4">
            <FileUp className="text-blue-500" size={32} />
          </div>
          <h3 className="text-xl font-semibold text-white mb-2">Upload de PDF</h3>
          <p className="text-gray-400 text-sm mb-6">Arraste seus arquivos aqui ou clique para selecionar</p>
          <input 
            type="file" 
            id="file-upload" 
            className="hidden" 
            accept=".pdf"
            onChange={handleFileUpload}
            disabled={isUploading}
          />
          <label 
            htmlFor="file-upload"
            className={`cursor-pointer px-6 py-2.5 rounded-lg font-medium transition-all ${
              isUploading 
                ? "bg-gray-700 cursor-not-allowed" 
                : "bg-white text-black hover:bg-gray-200 active:scale-95"
            }`}
          >
            {isUploading ? "Indexando..." : "Selecionar Arquivo"}
          </label>
        </div>

        {/* Info Box */}
        <div className="bg-[#1a1a1a] rounded-2xl p-8 border border-[#2d2d2d]">
          <h3 className="text-xl font-semibold text-white mb-4 flex items-center">
            <AlertCircle className="mr-2 text-yellow-500" size={20} />
            Como funciona?
          </h3>
          <ul className="space-y-4 text-gray-400 text-sm">
            <li className="flex gap-3">
              <span className="text-white font-bold">1.</span>
              O PDF é processado e seu texto é extraído.
            </li>
            <li className="flex gap-3">
              <span className="text-white font-bold">2.</span>
              Geramos embeddings vetoriais usando IA.
            </li>
            <li className="flex gap-3">
              <span className="text-white font-bold">3.</span>
              Os vetores são salvos no banco de dados Pinecone.
            </li>
            <li className="flex gap-3">
              <span className="text-white font-bold">4.</span>
              O assistente busca nesses dados para responder.
            </li>
          </ul>
        </div>
      </div>

      <div className="mt-12">
        <h3 className="text-lg font-medium text-white mb-4 flex items-center">
          Documentos Indexados
          <span className="ml-3 bg-[#2d2d2d] text-gray-400 text-xs px-2 py-0.5 rounded-full">{docs.length}</span>
        </h3>
        
        <div className="bg-[#1a1a1a] rounded-xl border border-[#2d2d2d] overflow-hidden">
          {docs.length === 0 ? (
            <div className="p-8 text-center text-gray-500 italic">
              Nenhum documento indexado ainda.
            </div>
          ) : (
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-[#2d2d2d] text-gray-500 text-xs uppercase tracking-wider">
                  <th className="px-6 py-4 font-semibold">Documento</th>
                  <th className="px-6 py-4 font-semibold">Tamanho</th>
                  <th className="px-6 py-4 font-semibold">Status</th>
                  <th className="px-6 py-4 font-semibold text-right">Ações</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#2d2d2d]">
                {docs.map((doc) => (
                  <tr key={doc.id} className="hover:bg-[#252525] transition-colors group">
                    <td className="px-6 py-4">
                      <div className="flex items-center">
                        <FileText className="text-gray-400 mr-3" size={18} />
                        <div>
                          <p className="text-sm font-medium text-white">{doc.name}</p>
                          <p className="text-xs text-gray-500" suppressHydrationWarning>
                            {new Date(doc.uploadedAt).toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-400">{doc.size}</td>
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-green-500/10 text-green-500">
                        <CheckCircle2 size={12} className="mr-1" />
                        Indexado
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button 
                        onClick={() => removeDoc(doc.id)}
                        className="text-gray-500 hover:text-red-400 transition-colors p-1"
                      >
                        <Trash2 size={16} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
};
