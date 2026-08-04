'use client';

import { useEffect, useState } from 'react';
import ResourceDeck from '@/components/ResourceDeck';

export default function HomePage() {
  const [featured, setFeatured] = useState(null);

  useEffect(() => {
    fetch('/api/sermons')
      .then((res) => res.json())
      .then((data) => setFeatured(data.find((s) => s.featured) || data[0]));
  }, []);

  const today = new Date().toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' });

  return (
    <div>
      <div className="px-[22px] pt-4">
        <div className="flex items-center justify-between mb-4">
          <div>
            <div className="font-mono text-[10px] font-semibold uppercase tracking-widest text-mist">
              {today}
            </div>
            <div className="font-serif italic text-[26px] leading-none mt-1">Welcome Home</div>
          </div>
          <div className="flex items-center gap-2.5">
            <a
              href="https://www.instagram.com/hillsongberlin"
              target="_blank"
              rel="noreferrer"
              className="w-8 h-8 rounded-full bg-paper border border-line flex items-center justify-center"
              aria-label="Instagram"
            >
              <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="#211C15" strokeWidth="1.8">
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.2" cy="6.8" r="0.6" fill="#211C15" stroke="none" />
              </svg>
            </a>
            <a
              href="https://www.youtube.com/c/HillsongBerlin"
              target="_blank"
              rel="noreferrer"
              className="w-9 h-9 rounded-full bg-green text-bg flex items-center justify-center"
              aria-label="YouTube"
            >
              <svg viewBox="0 0 24 24" width="14" height="14"><path d="M8 5v14l11-7z" fill="#F7F1E3" /></svg>
            </a>
          </div>
        </div>

        <a
          href="https://goo.gl/maps/Lii82U64BHu8VN1cA"
          target="_blank"
          rel="noreferrer"
          className="rounded-2xl bg-green text-bg p-4 flex items-center justify-between"
        >
          <div>
            <div className="font-mono text-[10px] uppercase tracking-widest text-white/60">
              Sunday Services
            </div>
            <div className="font-mono text-[15px] font-semibold mt-0.5">10:30 · 12:30 · 14:30</div>
            <div className="text-[11px] text-white/70 mt-1">Klosterstraße 44, 10179 Berlin</div>
          </div>
          <div className="w-11 h-11 rounded-full border-[1.4px] border-dashed border-white/55 flex items-center justify-center text-center font-mono text-[8px] leading-tight p-1 shrink-0">
            PLAN
            <br />
            YOUR
            <br />
            VISIT
          </div>
        </a>
      </div>

      <div className="flex items-baseline justify-between px-[22px] pt-6 pb-3">
        <h2 className="font-serif italic text-[21px]">Resource cards</h2>
        <span className="font-mono text-[10px] text-mist">tap to shuffle</span>
      </div>
      <div className="px-[22px]">
        <ResourceDeck />
      </div>

      <div className="flex items-baseline justify-between px-[22px] pt-6 pb-3">
        <h2 className="font-serif italic text-[21px]">Latest message</h2>
        <a href="/watch" className="font-mono text-[10.5px] font-semibold text-green">watch →</a>
      </div>
      <div className="px-[22px]">
        {featured ? (
          <div>
            <div className="rounded-xl overflow-hidden border border-line">
              <iframe
                title={featured.title}
                src={`https://open.spotify.com/embed/episode/${featured.id}?utm_source=generator&theme=0`}
                width="100%"
                height="152"
                frameBorder="0"
                allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                loading="lazy"
              />
            </div>
            <a
              href={`https://open.spotify.com/episode/${featured.id}`}
              target="_blank"
              rel="noreferrer"
              className="mt-2 flex items-center justify-center gap-2 w-full py-2.5 rounded-lg bg-green text-bg font-mono text-[11px] font-bold"
            >
              ▶ Listen on Spotify
            </a>
          </div>
        ) : (
          <div className="h-[152px] rounded-xl bg-paper border border-line flex items-center justify-center text-mist font-mono text-xs">
            Loading latest message…
          </div>
        )}
      </div>

      <div className="mx-[22px] mt-6 p-5 rounded-xl bg-paper border border-line border-l-[3px] border-l-red">
        <p className="font-serif italic text-[18px] leading-snug">
          &ldquo;For where two or three gather in my name, there am I with them.&rdquo;
        </p>
        <p className="font-mono text-[10px] text-red font-semibold mt-2.5 tracking-wide">MATTHEW 18:20</p>
      </div>
      <div className="h-2" />
    </div>
  );
}
