import './globals.css';
import type { Metadata } from 'next';
import Topbar from '@/app/components/Topbar';
import Dock from '@/app/components/Dock';

export const metadata: Metadata = {
  title: 'AMP — AI-powered management OS',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        {/* full-width top bar (bleeds), content centered */}
        <div className="topbar-bleed">
          <div className="container">
            <Topbar />
          </div>
        </div>

        {/* page content sized to viewport (no page scroll) */}
        <main className="container page-fit">
          {children}
        </main>

        {/* fixed dock, centered; always visible */}
        <div className="dock-fixed">
          <div className="container">
            <Dock />
          </div>
        </div>
      </body>
    </html>
  );
}
