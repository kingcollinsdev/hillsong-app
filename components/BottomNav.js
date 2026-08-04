'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const TABS = [
  {
    href: '/',
    label: 'Home',
    icon: (active) => (
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke={active ? '#234B36' : '#8C8271'} strokeWidth="1.8">
        <path d="M3 11l9-8 9 8" />
        <path d="M5 10v10h14V10" />
      </svg>
    ),
  },
  {
    href: '/resources',
    label: 'Cards',
    icon: (active) => (
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke={active ? '#234B36' : '#8C8271'} strokeWidth="1.8">
        <rect x="3" y="4" width="7" height="16" rx="1.5" />
        <rect x="14" y="4" width="7" height="10" rx="1.5" />
      </svg>
    ),
  },
  {
    href: '/watch',
    label: 'Watch',
    icon: (active) => (
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke={active ? '#234B36' : '#8C8271'} strokeWidth="1.8">
        <rect x="2" y="5" width="20" height="14" rx="2.5" />
        <path d="M10 9l5 3-5 3z" fill={active ? '#234B36' : '#8C8271'} stroke="none" />
      </svg>
    ),
  },
  {
    href: '/calendar',
    label: 'Calendar',
    icon: (active) => (
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke={active ? '#234B36' : '#8C8271'} strokeWidth="1.8">
        <rect x="3" y="5" width="18" height="16" rx="2.5" />
        <path d="M8 3v4M16 3v4M3 10h18" />
      </svg>
    ),
  },
];

export default function BottomNav() {
  const pathname = usePathname();

  return (
    <nav
      className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md bg-paper border-t border-line flex justify-around items-start pt-3 z-40 perf-top"
      style={{ paddingBottom: 'calc(0.5rem + var(--safe-bottom))' }}
    >
      {TABS.map((tab) => {
        const active = pathname === tab.href;
        return (
          <Link
            key={tab.href}
            href={tab.href}
            className="flex flex-col items-center gap-1 w-14"
          >
            {tab.icon(active)}
            <span className={`text-[10px] font-bold ${active ? 'text-green' : 'text-mist'}`}>
              {tab.label}
            </span>
            <span className={`w-4 h-0.5 rounded mt-0.5 ${active ? 'bg-red' : 'bg-transparent'}`} />
          </Link>
        );
      })}
    </nav>
  );
}
