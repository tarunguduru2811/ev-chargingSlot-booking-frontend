"use client";

import { useState } from "react";

import { useRouter } from "next/navigation";
import { useAuthStore } from "../store/auth.store";
import { loginUser } from "../services/auth.service";

export default function LoginPage() {
  const router = useRouter();
  const setAuth = useAuthStore((s) => s.setAuth);

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const handleLogin = async () => {
    try {
      const res = await loginUser(form);
      console.log("Reponse from Login",res.result.token);
      setAuth({
        user: res.result.user,
        token: res.result.token,
      });

      // 🎯 Role-based redirect
      if (res.result.user.role === "SUPER_ADMIN") {
        router.push("/admin");
      } else if (res.result.user.role === "STATION_ADMIN") {
        router.push("/admin/stations");
      } else {
        router.push("/");
      }
    } catch (err: any) {
      console.log("Error",err);
      alert(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="flex h-screen items-center justify-center">
      <div className="p-6 border rounded w-80 space-y-4">
        <h2 className="text-xl font-bold">Login</h2>

        <input
          placeholder="Email"
          className="w-full border p-2"
          onChange={(e) =>
            setForm({ ...form, email: e.target.value })
          }
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full border p-2"
          onChange={(e) =>
            setForm({ ...form, password: e.target.value })
          }
        />

        <button
          onClick={handleLogin}
          className="w-full bg-black text-white p-2"
        >
          Login
        </button>
      </div>
    </div>
  );
}