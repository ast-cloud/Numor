"use client";
import { CAProfileProvider } from "@/hooks/use-ca-profile";

export default function CALayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // const { theme, toggleTheme } = useTheme();


  return (
    <CAProfileProvider>
     {children}
    </CAProfileProvider>
  );
}

