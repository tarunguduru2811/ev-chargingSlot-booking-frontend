"use client"
import Image from "next/image";
import { useAuthInit } from "./hooks/useAuthInit";

export default function Home() {
  useAuthInit();
  return (
    <div className="p-5">
      EV BOOKING APP
    </div>
  );
}
