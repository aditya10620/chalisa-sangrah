"use client";
import { useState } from "react";
import Link from "next/link";

export default function ChalisaList({ items }) {
  const [q, setQ] = useState("");
  const filtered = items.filter((c) =>
    (c.title + c.deity).toLowerCase().includes(q.toLowerCase())
  );

  return (
    <>
      <input
        className="search"
        placeholder="चालीसा खोजें... (Search)"
        value={q}
        onChange={(e) => setQ(e.target.value)}
      />
      <div className="grid">
        {filtered.map((c) => (
          <Link key={c.slug} href={`/chalisa/${c.slug}`} className="card">
            <h3>{c.title}</h3>
            <small>{c.deity}</small>
          </Link>
        ))}
      </div>
    </>
  );
}