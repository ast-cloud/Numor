"use client";

import { ThemeProvider } from "@/hooks/use-theme";
import { Toaster } from "@/components/ui/toaster";
import ChatBot from "@/components/ChatBot";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider>
      {children}
      <Toaster />
      <ChatBot />
    </ThemeProvider>
  );
}
