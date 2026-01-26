"use client";

import { createContext, useContext, useState } from "react";

export type User = {
  id: string;
  email: string;
  name: string;
  phone: string;
  userType: string;
  isActive: boolean;
  createdAt: string;
  role: string;
};

export type UserContextType = {
  user: User | null;
  activeUserRole?: "SME_USER" | "CA_USER";
  setActiveUserRole?: (role: "SME_USER" | "CA_USER") => void;
};

const UserContext = createContext<UserContextType | null>(null);

export function UserProvider({
  user,
  children,
}: {
  user: User | null;
  children: React.ReactNode;
}) {
  const [activeUserRole, setActiveUserRole] = useState<"SME_USER" | "CA_USER">(
    user?.role === "CA_USER" ? "CA_USER" : "SME_USER"
  );

  return (
    <UserContext.Provider value={{
      user,
      activeUserRole,
      setActiveUserRole,
    }}>
      {children}
    </UserContext.Provider>
  );
}

export function useUserContext(): UserContextType {
  const ctx = useContext(UserContext);
  if (ctx === null) {
    throw new Error("useUserContext must be used inside UserProvider");
  }
  return ctx;
}
