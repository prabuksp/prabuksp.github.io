"use client";

import { MotionConfig } from "framer-motion";
import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { roles, type Role, type RoleId } from "@/lib/data";

type Ctx = { role: Role; setRole: (id: RoleId) => void };
const RoleContext = createContext<Ctx | null>(null);

export function useRole() {
  const ctx = useContext(RoleContext);
  if (!ctx) throw new Error("useRole must be used inside Providers");
  return ctx;
}

const isRoleId = (v: string | null): v is RoleId => roles.some((r) => r.id === v);

export function Providers({ children }: { children: React.ReactNode }) {
  const [roleId, setRoleId] = useState<RoleId>("platform");

  // A ?role= link (for tailored applications) wins over the last saved choice.
  useEffect(() => {
    const fromUrl = new URLSearchParams(window.location.search).get("role");
    const saved = window.localStorage.getItem("role");
    if (isRoleId(fromUrl)) setRoleId(fromUrl);
    else if (isRoleId(saved)) setRoleId(saved);
  }, []);

  const setRole = useCallback((id: RoleId) => {
    setRoleId(id);
    window.localStorage.setItem("role", id);
  }, []);

  const role = roles.find((r) => r.id === roleId) ?? roles[0];

  return (
    <RoleContext.Provider value={{ role, setRole }}>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </RoleContext.Provider>
  );
}
