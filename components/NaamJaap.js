"use client";
import { useEffect, useRef, useState } from "react";
import { supabase } from "@/lib/supabase";

const FLUSH_MS = 3000;  // send your taps to the database every 3 seconds
const POLL_MS = 5000;   // refresh totals from the database every 5 seconds

export default function NaamJaap({ items }) {
  const [totals, setTotals] = useState({});
  const [mine, setMine] = useState({});
  const [err, setErr] = useState("");
  const pending = useRef({});   // taps waiting to be sent
  const inflight = useRef({});  // taps being sent right now
  const timer = useRef(null);

  async function flush() {
    clearTimeout(timer.current);
    timer.current = null;

    const batch = pending.current;
    pending.current = {};

    for (const [key, n] of Object.entries(batch)) {
      if (!n) continue;
      inflight.current[key] = n;

      const { data, error } = await supabase.rpc("add_jaap", { p_slug: key, p_n: n });

      delete inflight.current[key];
      if (error) {
        setErr("Write error: " + error.message);
        pending.current[key] = (pending.current[key] || 0) + n; // retry later
      } else if (data !== null && data !== undefined) {
        setTotals((t) => ({ ...t, [key]: Number(data) + (pending.current[key] || 0) }));
      }
    }
  }

  async function fetchTotals() {
    if (document.visibilityState === "hidden") return; // save requests when tab is hidden

    const { data, error } = await supabase
      .from("jaap")
      .select("slug,count")
      .in("slug", items.map((i) => i.key));

    if (error) {
      setErr("Read error: " + error.message);
      return;
    }
    setErr("");

    const t = {};
    (data || []).forEach((r) => {
      t[r.slug] =
        Number(r.count) +
        (pending.current[r.slug] || 0) +
        (inflight.current[r.slug] || 0);
    });
    setTotals((old) => ({ ...old, ...t }));
  }

  useEffect(() => {
    try {
      setMine(JSON.parse(localStorage.getItem("my-jaap") || "{}"));
    } catch {}

    fetchTotals();
    const poll = setInterval(fetchTotals, POLL_MS);

    const onVisible = () => {
      if (document.visibilityState === "hidden") flush();
      else fetchTotals(); // refresh at once when you come back to the app
    };
    document.addEventListener("visibilitychange", onVisible);
    window.addEventListener("pagehide", flush);

    return () => {
      clearInterval(poll);
      document.removeEventListener("visibilitychange", onVisible);
      window.removeEventListener("pagehide", flush);
      flush();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [items]);

  function add(key) {
    setTotals((t) => ({ ...t, [key]: (t[key] || 0) + 1 }));
    setMine((m) => {
      const next = { ...m, [key]: (m[key] || 0) + 1 };
      try {
        localStorage.setItem("my-jaap", JSON.stringify(next));
      } catch {}
      return next;
    });

    pending.current[key] = (pending.current[key] || 0) + 1;
    if (!timer.current) timer.current = setTimeout(flush, FLUSH_MS);
  }

  return (
    <>
      {err && <p style={{ color: "crimson", marginBottom: 12 }}>{err}</p>}
      <p className="naam-live">🔄 कुल जाप हर 5 सेकंड में अपने आप अपडेट होता है</p>
      <div className="naam-grid">
        {items.map((n) => (
          <div className="naam-card" key={n.key}>
            <h3>{n.name}</h3>
            <p className="naam-mine">
              मेरा जाप: <b>{(mine[n.key] || 0).toLocaleString("en-IN")}</b>
            </p>
            <p className="naam-total">
              सभी भक्तों का: {(totals[n.key] || 0).toLocaleString("en-IN")}
            </p>
            <button className="btn naam-btn" onClick={() => add(n.key)}>
              🙏 जाप करें
            </button>
          </div>
        ))}
      </div>
    </>
  );
}