"use client";

import { createContext, useCallback, useContext, useState } from "react";
import type { MockUser } from "@/types/user";
import { DEFAULT_MOCK_USER } from "@/data/users";
import { identifyUser, resetIdentity } from "@/lib/posthog/identity";

interface AppContextValue {
  currentUser: MockUser;
  setCurrentUser: (user: MockUser) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [currentUser, setCurrentUserState] = useState<MockUser>(DEFAULT_MOCK_USER);

  const setCurrentUser = useCallback((user: MockUser) => {
    if (user.plan === "anonymous") {
      resetIdentity();
    } else {
      identifyUser(user);
    }
    setCurrentUserState(user);
    localStorage.setItem("ph-lab-current-user", user.id);
  }, []);

  return (
    <AppContext.Provider value={{ currentUser, setCurrentUser }}>
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useAppContext must be used within AppProvider");
  return ctx;
}
