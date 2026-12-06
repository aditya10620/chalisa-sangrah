"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Tabs() {
  const p = usePathname();
  const cls = (active) => "tab" + (active ? " active" : "");

  return (
    <nav className="tabs">
      <Link href="/" className={cls(p === "/" || p.startsWith("/chalisa"))}>📖 चालीसा</Link>
      <Link href="/jaap" className={cls(p.startsWith("/jaap"))}>📿 नाम जाप</Link>
    </nav>
  );
}