"use client";

import React, { useState, useRef, useEffect } from "react";
import { Send, User, Bot, Sparkles, Loader2 } from "lucide-react";
import { Message } from "@/types";

export const ChatInterface: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMessages([
      {
        id: "welcome",
        role: "assistant",
        content:
          "Olá! Eu sou seu assistente de conhecimento. Pergunte qualquer coisa baseada nos documentos que você enviou.",
        timestamp: new Date(),
      },
    ]);
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: input,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ question: input }),
      });

      if (!response.ok) {
        throw new Error("Falha ao enviar mensagem");
      }

      const data = await response.json();
      
      const assistantMessage: Message = {
        id: Date.now().toString(),
        role: "assistant",
        content: data.answer,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, assistantMessage]);
    } catch (error) {
      console.error(error);
      const errorMessage: Message = {
        id: Date.now().toString(),
        role: "assistant",
        content: "Desculpe, ocorreu um erro ao processar sua pergunta.",
        timestamp: new Date()
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-full w-full bg-[#0d0d0d] relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-2xl h-96 bg-blue-600/5 blur-[120px] pointer-events-none"></div>

      {/* Header */}
      <div className="h-14 border-b border-[#2d2d2d] flex items-center px-6 shrink-0 bg-[#0d0d0d]/80 backdrop-blur-md z-10">
        <Sparkles size={18} className="text-blue-500 mr-2" />
        <h2 className="font-semibold text-gray-200">PineKnowledge Assistant</h2>
        <div className="ml-auto flex gap-2">
            <span className="text-[10px] bg-green-500/10 text-green-500 border border-green-500/20 px-2 py-0.5 rounded-full font-medium">Pinecone Connected</span>
        </div>
      </div>

      {/* Messages */}
      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-4 md:p-8 space-y-8 scroll-smooth"
      >
        <div className="max-w-3xl mx-auto space-y-8 pb-32">
          {messages.map((msg) => (
            <div 
              key={msg.id} 
              className={`flex gap-4 md:gap-6 ${msg.role === "assistant" ? "items-start" : "flex-row-reverse items-start"}`}
            >
              <div className={`shrink-0 w-8 h-8 rounded-lg flex items-center justify-center ${
                msg.role === "assistant" ? "bg-blue-600" : "bg-[#2d2d2d]"
              }`}>
                {msg.role === "assistant" ? <Bot size={18} className="text-white" /> : <User size={18} className="text-gray-300" />}
              </div>
              
              <div className={`flex flex-col max-w-[85%] ${msg.role === "user" ? "items-end" : ""}`}>
                <div className={`p-4 rounded-2xl text-sm leading-relaxed ${
                  msg.role === "assistant" 
                    ? "bg-transparent text-gray-200 border border-transparent" 
                    : "bg-[#1a1a1a] text-white border border-[#2d2d2d]"
                }`}>
                  {msg.content}
                </div>
                <span
                  className="text-[10px] text-gray-500 mt-2 px-1"
                  suppressHydrationWarning
                >
                  {new Date(msg.timestamp).toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </span>
              </div>
            </div>
          ))}
          
          {isLoading && (
            <div className="flex gap-4 md:gap-6 animate-pulse">
              <div className="shrink-0 w-8 h-8 rounded-lg bg-blue-600/20 flex items-center justify-center">
                <Loader2 size={18} className="text-blue-500 animate-spin" />
              </div>
              <div className="space-y-2 max-w-sm">
                <div className="h-4 bg-[#1a1a1a] rounded w-full"></div>
                <div className="h-4 bg-[#1a1a1a] rounded w-3/4"></div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Input Area */}
      <div className="absolute bottom-0 left-0 right-0 p-4 md:p-8 bg-gradient-to-t from-[#0d0d0d] via-[#0d0d0d]/90 to-transparent">
        <div className="max-w-3xl mx-auto relative group">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                handleSend();
              }
            }}
            placeholder="Pergunte sobre seus dados..."
            rows={1}
            className="w-full bg-[#1a1a1a] border border-[#2d2d2d] rounded-2xl py-4 pl-4 pr-14 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 transition-all resize-none shadow-2xl"
          />
          <button
            onClick={handleSend}
            disabled={!input.trim() || isLoading}
            className={`absolute right-3 bottom-3 p-2 rounded-xl transition-all ${
              input.trim() && !isLoading 
                ? "bg-white text-black hover:bg-gray-200 active:scale-90" 
                : "bg-[#2d2d2d] text-gray-500 cursor-not-allowed"
            }`}
          >
            <Send size={18} />
          </button>
        </div>
        <p className="text-center text-[10px] text-gray-600 mt-3">
          IA pode cometer erros. Verifique informações importantes.
        </p>
      </div>
    </div>
  );
};
