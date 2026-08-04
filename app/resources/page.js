'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { colorFor } from '@/components/colors';

export default function ResourcesPage() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState('');
  const carouselRef = useRef(null);

  function scrollCarousel(dir) {
    const el = carouselRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * 168, behavior: 'smooth' });
  }

  useEffect(() => {
    fetch('/api/resources')
      .then((res) => res.json())
      .then((data) => {
        setItems(data);
        setLoading(false);
      });
  }, []);

  const q = query.trim().toLowerCase();
  const matches = (item) =>
    !q || item.title.toLowerCase().includes(q) || item.subtitle.toLowerCase().includes(q) || item.tag.toLowerCase().includes(q);

  const cards = useMemo(() => items.filter((i) => i.category !== 'sermon-notes' && matches(i)), [items, q]);
  const notes = useMemo(() => items.filter((i) => i.category === 'sermon-notes' && matches(i)), [items, q]);

  return (
    <div>
      <div className="px-[22px] pt-4">
        <div className="font-mono text-[10px] font-semibold uppercase tracking-widest text-mist">The library</div>
        <div className="font-serif italic text-[26px] mt-1">Resources</div>
      </div>

      {/* search */}
      <div className="px-[22px] pt-4">
        <div className="flex items-center gap-2 bg-paper border border-line rounded-full px-3.5 py-2.5">
          <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="#8C8271" strokeWidth="2" className="shrink-0">
            <circle cx="11" cy="11" r="7" />
            <path d="M21 21l-4.3-4.3" />
          </svg>
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search resources & notes"
            className="bg-transparent outline-none border-none text-[13px] font-sans w-full placeholder:text-mist"
          />
          {query && (
            <button onClick={() => setQuery('')} className="text-mist font-mono text-[11px] shrink-0">
              clear
            </button>
          )}
        </div>
      </div>

      {/* cards carousel */}
      <div className="flex items-baseline justify-between px-[22px] pt-6 pb-3">
        <div>
          <h2 className="font-serif italic text-[21px]">Cards</h2>
          <p className="font-mono text-[9px] text-mist mt-0.5 uppercase tracking-wide">{cards.length} {cards.length === 1 ? 'card' : 'cards'} · swipe or tap</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => scrollCarousel(-1)}
            aria-label="Scroll left"
            className="w-7 h-7 rounded-full bg-paper border border-line flex items-center justify-center active:scale-95 transition-transform"
          >
            <svg viewBox="0 0 24 24" width="11" height="11" fill="none" stroke="#211C15" strokeWidth="2.4">
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>
          <button
            onClick={() => scrollCarousel(1)}
            aria-label="Scroll right"
            className="w-7 h-7 rounded-full bg-green flex items-center justify-center active:scale-95 transition-transform"
          >
            <svg viewBox="0 0 24 24" width="11" height="11" fill="none" stroke="#F7F1E3" strokeWidth="2.4">
              <path d="M9 18l6-6-6-6" />
            </svg>
          </button>
        </div>
      </div>
      <div className="fade-edges">
        <div ref={carouselRef} className="snap-x-carousel flex gap-3 px-[22px] pb-2 overflow-x-auto">
          {loading && <div className="text-mist font-mono text-xs py-6">Loading…</div>}
          {!loading && cards.length === 0 && (
            <div className="text-mist font-mono text-xs py-6">No cards match &ldquo;{query}&rdquo;.</div>
          )}
          {cards.map((card, i) => {
            const c = colorFor(card.color);
            return (
              <a
                key={card.id}
                href={card.link || '#'}
                target={card.link?.startsWith('http') ? '_blank' : undefined}
                rel="noreferrer"
                className="shrink-0 w-[156px] h-[168px] relative rounded-2xl p-4 flex flex-col justify-between active:scale-[0.97] transition-transform shadow-[0_8px_20px_-10px_rgba(33,28,21,0.25)]"
                style={{ background: c.tint, border: `1px solid ${c.bg}22` }}
              >
                <div className="flex items-start justify-between">
                  <span
                    className="font-mono text-[8.5px] font-bold uppercase tracking-wider px-2 py-1 rounded-full"
                    style={{ background: c.bg, color: '#F7F1E3' }}
                  >
                    {card.tag}
                  </span>
                  <span className="font-mono text-[8px]" style={{ color: c.text, opacity: 0.5 }}>
                    0{i + 1}
                  </span>
                </div>
                <div>
                  <h4 className="font-serif italic text-[18px] leading-tight" style={{ color: c.text }}>
                    {card.title}
                  </h4>
                  <div className="flex items-end justify-between mt-1.5">
                    <span className="font-mono text-[9.5px] leading-snug" style={{ color: c.text, opacity: 0.72 }}>
                      {card.subtitle}
                    </span>
                    <span
                      className="font-mono text-[10px] font-bold shrink-0 w-6 h-6 rounded-full flex items-center justify-center ml-1"
                      style={{ background: c.bg, color: '#F7F1E3' }}
                    >
                      ↗
                    </span>
                  </div>
                </div>
              </a>
            );
          })}
        </div>
      </div>

      {/* divider */}
      <div className="flex items-center gap-3 mx-[22px] mt-7 mb-1">
        <div className="flex-1 border-t border-dashed border-line" />
        <span className="font-mono text-[9px] text-mist uppercase tracking-widest">notes</span>
        <div className="flex-1 border-t border-dashed border-line" />
      </div>

      {/* message notes */}
      <div className="flex items-baseline justify-between px-[22px] pt-5 pb-3">
        <h2 className="font-serif italic text-[21px]">Message notes</h2>
        <span className="font-mono text-[10px] text-mist">{notes.length}</span>
      </div>
      <div className="px-[22px] space-y-2.5 pb-2">
        {!loading && notes.length === 0 && (
          <div className="text-mist font-mono text-xs py-4">
            {q ? `No notes match "${query}".` : 'No message notes posted yet — check back after Sunday.'}
          </div>
        )}
        {notes.map((note) => {
          const c = colorFor(note.color);
          return (
            <a
              key={note.id}
              href={note.link}
              target="_blank"
              rel="noreferrer"
              className="flex gap-3 items-center p-3 rounded-xl bg-paper border-l-[3px] active:scale-[0.99] transition-transform shadow-[0_4px_14px_-10px_rgba(33,28,21,0.3)]"
              style={{ borderLeftColor: c.bg }}
            >
              <div
                className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0"
                style={{ background: c.tint }}
              >
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke={c.text} strokeWidth="1.8">
                  <path d="M4 19.5A2.5 2.5 0 016.5 17H20" />
                  <path d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z" />
                </svg>
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="text-[13.5px] font-bold truncate">{note.title}</h4>
                <p className="font-mono text-[10px] text-mist mt-0.5">{note.subtitle}</p>
              </div>
              <span
                className="font-mono text-[9px] font-bold shrink-0 px-2 py-1 rounded-full"
                style={{ background: c.tint, color: c.text }}
              >
                PDF ↗
              </span>
            </a>
          );
        })}
      </div>
    </div>
  );
}
