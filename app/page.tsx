import { MainShell } from "@/components/MainShell";
import { ChatInterface } from "@/components/ChatInterface";
import { KnowledgeManager } from "@/components/KnowledgeManager";
import { AppMode } from "@/types";

interface PageProps {
  searchParams: Promise<{ mode?: string }>;
}

export default async function Home({ searchParams }: PageProps) {
  const params = await searchParams;
  const mode = params.mode?.toUpperCase();
  const currentMode = mode === "TRAIN" ? AppMode.TRAIN : AppMode.CHAT;

  return (
    <MainShell currentMode={currentMode}>
      {currentMode === AppMode.CHAT ? (
        <ChatInterface />
      ) : (
        <div className="flex-1 overflow-y-auto">
          <KnowledgeManager />
        </div>
      )}
    </MainShell>
  );
}
