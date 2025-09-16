'use client';
import { useState } from 'react';

export default function AskBar({
    onAsk,
    size = 'md',
}: { onAsk?: (q: string) => void; size?: 'sm' | 'md' }) {
    const [q, setQ] = useState('');
    const fire = () => {
        const query = q.trim();
        if (!query) return;
        onAsk?.(query);
        alert(`(demo) You asked AMP: “${query}”`);
        setQ('');
    };
    return (
        <div className={`askbar ${size === 'sm' ? 'sm' : ''}`}>
            <input
                value={q}
                onChange={e => setQ(e.target.value)}
                onKeyDown={e => { if (e.key === 'Enter') fire(); }}
                placeholder="Ask AMP or search (Ctrl/⌘ K)"
                aria-label="Ask AMP"
            />
            <button onClick={fire} aria-label="Ask AMP">Ask</button>
        </div>
    );
}
