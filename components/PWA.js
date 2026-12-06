"use client";
import { useEffect, useState } from "react";

export default function PWA() {
  const [prompt, setPrompt] = useState(null);
  const [showIOS, setShowIOS] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    if ("serviceWorker" in navigator && process.env.NODE_ENV === "production") {
      navigator.serviceWorker.register("/sw.js").catch(() => {});
    }

    const standalone =
      window.matchMedia("(display-mode: standalone)").matches ||
      window.navigator.standalone;
    if (standalone) {
      setHidden(true);
      return;
    }

    const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent);
    if (isIOS) setShowIOS(true);

    const onPrompt = (e) => {
      e.preventDefault();
      setPrompt(e);
    };
    const onInstalled = () => setHidden(true);

    window.addEventListener("beforeinstallprompt", onPrompt);
    window.addEventListener("appinstalled", onInstalled);
    return () => {
      window.removeEventListener("beforeinstallprompt", onPrompt);
      window.removeEventListener("appinstalled", onInstalled);
    };
  }, []);

  async function install() {
    prompt.prompt();
    await prompt.userChoice;
    setPrompt(null);
  }

  if (hidden || (!prompt && !showIOS)) return null;

  return (
    <div className="pwa-bar">
      {prompt ? (
        <>
          <span>📲 ऐप की तरह इंस्टॉल करें</span>
          <button className="pwa-install" onClick={install}>Install</button>
        </>
      ) : (
        <span>iPhone: Share ⬆️ दबाएँ, फिर "Add to Home Screen" चुनें</span>
      )}
      <button className="pwa-close" onClick={() => setHidden(true)} aria-label="Close">✕</button>
    </div>
  );
}