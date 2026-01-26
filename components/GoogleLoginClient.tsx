"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useToast } from "@/hooks/use-toast";

export default function GoogleLoginClient() {
  const router = useRouter();
  const { toast } = useToast();

  async function handleGoogleLogin(response) {
    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_BACKEND_HOST}/auth/google`,
        {
          method: "POST",
          credentials: "include",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ idToken: response.credential }),
        }
      );

      const data = await res.json();
      if (!res.ok) throw new Error(data?.message || "Login failed");

      toast({
        title: "Success",
        description: "Logged in with Google",
      });

      router.push("/dashboard");
    } catch (e) {
      toast({
        title: "Error",
        description: e?.message || "Google login failed",
        variant: "destructive",
      });
    }
  }

  useEffect(() => {
    // @ts-expect-error - Google Sign-In library is loaded externally and not typed
    if (!window.google) return;

    // @ts-expect-error - Google Sign-In library is loaded externally and not typed
    window.google.accounts.id.initialize({
      client_id: process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID!,
      callback: handleGoogleLogin,
    });
  }, []);

  return null; // nothing rendered — no hydration issues
}
