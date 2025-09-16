'use client';

import { useEffect, useState } from 'react';
import Logo from '@/app/components/Logo';

export default function Topbar() {
  // client-only clock (prevents hydration mismatches)
  const [clock, setClock] = useState<string>('');

  useEffect(() => {
    const fmt = () =>
      setClock(
        new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      );
    fmt();
    const id = setInterval(fmt, 60_000);
    return () => clearInterval(id);
  }, []);

  return (
    <header className="topbar">
      {/* left: logo + brand */}
      <div className="tb-left">
        {/* use width/height (not size/withWord) */}
        <Logo width={160} height={48} />
        <div className="brand">
          <div className="name">AMP</div>
          <div className="tag">AI-powered management OS</div>
        </div>
      </div>

      {/* center: Ask AMP */}
      <div className="tb-center">
        <div className="askbar sm">
          <input placeholder="Ask AMP or search (Ctrl/⌘ K)" />
          <button type="button">Ask</button>
        </div>
      </div>

      {/* right: status + clock + powered */}
      <div className="tb-right">
        <span className="pill ok">Sync OK</span>
        {clock && <span className="pill">{clock}</span>}
        <span className="powered compact">Powered by AI • OpenAI</span>
      </div>
    </header>
  );
}
