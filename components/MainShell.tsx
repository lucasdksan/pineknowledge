"use client";

import React, { useState } from "react";
import { Sidebar } from "@/components/Sidebar";
import { AppMode } from "@/types";

interface MainShellProps {
  children: React.ReactNode;
  currentMode: AppMode;
}

export function MainShell({ children, currentMode }: MainShellProps) {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className="flex h-screen bg-[#0d0d0d] text-white overflow-hidden">
      <Sidebar 
        currentMode={currentMode} 
        isOpen={sidebarOpen}
        setIsOpen={setSidebarOpen}
      />
      
      <main className="flex-1 relative flex flex-col min-w-0">
        {children}
      </main>
    </div>
  );
}
