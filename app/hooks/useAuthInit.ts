"use client";

import { useEffect } from "react";
import { useAuthStore } from "../store/auth.store";
import { api } from "../lib/api";


export const useAuthInit = () => {
  const setAuth = useAuthStore((state) => state.setAuth);

  useEffect(() => {
    const init = async () => {
      const token = localStorage.getItem("token");

      if (!token) return;

      try {
        const res = await api.get("/auth/me"); // 👈 create this API later
        setAuth({ user: res.data, token });
      } catch {
        localStorage.removeItem("token");
      }
    };

    init();
  }, []);
};