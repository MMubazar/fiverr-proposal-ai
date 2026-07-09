"use client";

import { useEffect } from "react";
import { useAuthStore } from "@/store/auth-store";

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const fetchMe = useAuthStore((s) => s.fetchMe);
  const status = useAuthStore((s) => s.status);

  useEffect(() => {
    if (status === "idle") fetchMe();
  }, [status, fetchMe]);

  return <>{children}</>;
}
