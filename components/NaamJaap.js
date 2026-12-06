"use client";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

export default function NaamJaap({ items }) {
  const [totals, setTotals] = useState({});
  const [mine, setMine] = useState({});
  const [err, setErr] = useState("");

  useEffect(() => {
    try {
      setMine(JSON.parse(localStorage.getItem("my-jaap") || "{}"));
    } catch {}

    supabase
      .from("jaap")
      .select("slug,count")
      .in("slug", items.map((i) => i.key))
      .then(({ data, error }) => {
        if (error) {
          console.error("READ error:", error);
          setErr("Read error: " + error.message);
          return;
        }
        const t = {};
        (data || []).forEach((r) => (t[r.slug] = Number(r.count)));
        setTotals(t);
      });
  }, [items]);

  async function add(key) {
    setTotals((t) => ({ ...t, [key]: (t[key] || 0) + 1 }));

    const next = { ...mine, [key]: (mine[key] || 0) + 1 };
    setMine(next);
    try {
      localStorage.setItem("my-jaap", JSON.stringify(next));
    } catch {}

    const { data, error } = await supabase.rpc("increment_jaap", { p_slug: key });
    if (error) {
      console.error("WRITE error:", error);
      setErr("Write error: " + error.message);
    } else if (data !== null && data !== undefined) {
      setTotals((t) => ({ ...t, [key]: Number(data) }));
    }
  }

  return (
    <>
      {err && <p style={{ color: "crimson", marginBottom: 12 }}>{err}</p>}
      <div className="naam-grid">
        {items.map((n) => (
          <div className="naam-card" key={n.key}>
            <h3>{n.name}</h3>
            <p className="naam-mine">मेरा जाप: <b>{(mine[n.key] || 0).toLocaleString("en-IN")}</b></p>
            <p className="naam-total">सभी भक्तों का: {(totals[n.key] || 0).toLocaleString("en-IN")}</p>
            <button className="btn naam-btn" onClick={() => add(n.key)}>🙏 जाप करें</button>
          </div>
        ))}
      </div>
    </>
  );
}