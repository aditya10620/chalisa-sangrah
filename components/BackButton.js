"use client";
import { useRouter, usePathname } from "next/navigation";

export default function BackButton() {
  const router = useRouter();
  const pathname = usePathname();

  // hide on home page
  if (pathname === "/") return null;

  return (
    <button className="back-btn" onClick={() => router.push("/")} aria-label="Back to home">
      ← वापस
    </button>
  );
}