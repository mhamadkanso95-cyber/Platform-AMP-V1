'use client';

type PoweredByProps = {
    compact?: boolean;     // <-- declare the prop
    className?: string;
};

export default function PoweredBy({ compact = false, className }: PoweredByProps) {
    return (
        <div
            className={`powered ${compact ? 'compact' : ''} ${className ?? ''}`.trim()}
            title="Powered by AI · OpenAI"
            role="note"
            aria-label="Powered by AI · OpenAI"
        >
            {/* simple mark; swap with official mark later if you want */}
            <svg width="14" height="14" viewBox="0 0 24 24" aria-hidden>
                <circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" strokeWidth="2" />
                <path d="M12 6v12M6 12h12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
            <span>Powered by AI · OpenAI</span>
        </div>
    );
}
