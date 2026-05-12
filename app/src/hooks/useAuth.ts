"use client";
import { useCallback, useEffect, useState } from "react";
/*import type { User } from "@/src/interfaces/user";*/
import type { User } from "../interfacess/user";

const USERS_KEY = "app:users";
const SESSION_KEY = "app:session";

export function useAuth() {
  const [currentUser, setCurrentUser] = useState<User | null>(null);

  useEffect(() => {
    const raw = localStorage.getItem(SESSION_KEY);
    if (raw) setCurrentUser(JSON.parse(raw));
  }, []);

  const getUsers = (): User[] => {
    if (typeof window === "undefined") return [];
    return JSON.parse(localStorage.getItem(USERS_KEY) ?? "[]");
  };

  const register = useCallback((user: User): { ok: boolean; error?: string } => {
    const users = getUsers();
    if (users.some((u) => u.email === user.email)) {
      return { ok: false, error: "Email já registado" };
    }
    localStorage.setItem(USERS_KEY, JSON.stringify([...users, user]));
    return { ok: true };
  }, []);

  const login = useCallback((email: string, password: string) => {
    const users = getUsers();
    const found = users.find((u) => u.email === email && u.password === password);
    if (!found) return { ok: false, error: "Usuário não encontrado" };
    localStorage.setItem(SESSION_KEY, JSON.stringify(found));
    setCurrentUser(found);
    return { ok: true };
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem(SESSION_KEY);
    setCurrentUser(null);
  }, []);

  return { currentUser, register, login, logout };
}
