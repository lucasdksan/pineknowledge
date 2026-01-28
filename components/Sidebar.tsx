"use client";

import React from "react";
import Link from "next/link";
import { AppMode } from "@/types";
import { 
  MessageSquare, 
  Database, 
  Settings, 
  History, 
  ChevronLeft,
  ChevronRight
} from "lucide-react";

interface SidebarProps {
  currentMode: AppMode;
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ 
  currentMode, 
  isOpen,
  setIsOpen 
}) => {
  return (
    <div 
      className={`bg-[#0d0d0d] h-full flex flex-col border-r border-[#2d2d2d] transition-all duration-300 ${
        isOpen ? "w-64" : "w-16"
      }`}
    >
      <div className="p-3 flex items-center justify-between">
        {isOpen && <h1 className="font-bold text-lg text-white ml-2">PineKnowledge</h1>}
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="p-2 hover:bg-[#1a1a1a] rounded-lg transition-colors text-gray-400"
        >
          {isOpen ? <ChevronLeft size={20} /> : <ChevronRight size={20} />}
        </button>
      </div>

      <div className="px-2 mt-4 space-y-1">
        <Link
          href="/?mode=CHAT"
          className={`w-full flex items-center p-3 rounded-lg transition-colors group ${
            currentMode === AppMode.CHAT 
              ? "bg-[#1a1a1a] text-white" 
              : "text-gray-400 hover:bg-[#1a1a1a] hover:text-white"
          }`}
        >
          <MessageSquare size={20} className="shrink-0" />
          {isOpen && <span className="ml-3 font-medium">Chat Assistente</span>}
        </Link>

        <Link
          href="/?mode=TRAIN"
          className={`w-full flex items-center p-3 rounded-lg transition-colors group ${
            currentMode === AppMode.TRAIN 
              ? "bg-[#1a1a1a] text-white" 
              : "text-gray-400 hover:bg-[#1a1a1a] hover:text-white"
          }`}
        >
          <Database size={20} className="shrink-0" />
          {isOpen && <span className="ml-3 font-medium">Treinar Base</span>}
        </Link>
      </div>

      <div className="mt-auto px-2 pb-4 space-y-1">
        <div className="border-t border-[#2d2d2d] my-4 mx-2"></div>
        
        <button className="w-full flex items-center p-3 rounded-lg text-gray-400 hover:bg-[#1a1a1a] hover:text-white transition-colors">
          <History size={20} className="shrink-0" />
          {isOpen && <span className="ml-3">Histórico</span>}
        </button>

        <button className="w-full flex items-center p-3 rounded-lg text-gray-400 hover:bg-[#1a1a1a] hover:text-white transition-colors">
          <Settings size={20} className="shrink-0" />
          {isOpen && <span className="ml-3">Configurações</span>}
        </button>
      </div>
    </div>
  );
};
