'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Dock() {
  const pathname = usePathname() || '/';

  const items = [
    { href: '/', label: 'Overview' },
    { href: '/finance', label: 'Finance & Accounting' },
    { href: '/operations', label: 'Operations (Stock · Waste · Costs)' },
    { href: '/people', label: 'People & Staffing' },
    { href: '/marketing', label: 'Marketing & Strategy' },
    { href: '/data', label: 'Data Hub' },
  ];

  return (
    <div className="dock-wrap">
      <nav className="dock">
        {items.map(i => (
          <Link key={i.href} href={i.href} className={pathname === i.href ? 'active' : undefined}>
            {i.label}
          </Link>
        ))}
      </nav>
    </div>
  );
}
