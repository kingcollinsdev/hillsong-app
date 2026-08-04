'use client';

import { useEffect, useState } from 'react';

export default function WatchPage() {
  const [sermons, setSermons] = useState([]);
  const [openId, setOpenId] = useState(null);

  useEffect(() => {
    fetch('/api/sermons')
      .then((res) => res.json())
      .then((data) => {
        setSermons(data);
      });
  }, []);

  const featured = sermons.find((s) => s.featured);
  const rest = sermons.filter((s) => !s.featured);

  const dateLabel = (iso) =>
    new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });

  return (
    <div>
      <div className="px-[22px] pt-4">
        <div className="font-mono text-[10px] font-semibold uppercase tracking-widest text-mist">Teaching</div>
        <div className="font-serif italic text-[26px] mt-1">Watch</div>
        <p className="font-mono text-[10px] text-mist mt-1">
          Live from{' '}
          <a href="https://open.spotify.com/show/5JKoCMGgGOVykUy3VUqrCY" target="_blank" rel="noreferrer" className="underline text-green">
            The Hillsong Berlin Podcast
          </a>{' '}
          on Spotify
        </p>
      </div>

      {featured && (
        <div className="px-[22px] pt-4">
          <div className="font-mono text-[10px] uppercase tracking-wider text-mist">
            {dateLabel(featured.date)} · {featured.duration}
          </div>
          <h3 className="font-serif italic text-[19px] mt-1 mb-2">{featured.title}</h3>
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
      )}

      <div className="flex items-baseline justify-between px-[22px] pt-6 pb-3">
        <h2 className="font-serif italic text-[21px]">Recent messages</h2>
      </div>

      <div className="px-[22px] space-y-2">
        {rest.length === 0 && (
          <div className="text-center text-mist font-mono text-xs py-6">Loading episodes…</div>
        )}
        {rest.map((s) => {
          const isOpen = openId === s.id;
          return (
            <div key={s.id} className="border border-line rounded-lg overflow-hidden bg-paper">
              <div className="w-full flex gap-3 items-center p-2.5 text-left">
                <button
                  onClick={() => setOpenId(isOpen ? null : s.id)}
                  className="w-8 h-8 rounded-full bg-green-tint flex items-center justify-center shrink-0"
                >
                  <svg viewBox="0 0 24 24" width="10" height="10">
                    <path d={isOpen ? 'M6 6h12v12H6z' : 'M8 5v14l11-7z'} fill="#234B36" />
                  </svg>
                </button>
                <button onClick={() => setOpenId(isOpen ? null : s.id)} className="flex-1 min-w-0 text-left">
                  <h4 className="text-[13px] font-bold leading-snug truncate">{s.title}</h4>
                  <p className="font-mono text-[10px] text-mist mt-0.5">
                    {s.speaker.toUpperCase()} · {s.duration.toUpperCase()} · {dateLabel(s.date)}
                  </p>
                </button>
                <a
                  href={`https://open.spotify.com/episode/${s.id}`}
                  target="_blank"
                  rel="noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="font-mono text-[9px] font-semibold text-green shrink-0 pr-1"
                >
                  open ↗
                </a>
              </div>
              {isOpen && (
                <div className="px-2.5 pb-2.5">
                  <iframe
                    title={s.title}
                    src={`https://open.spotify.com/embed/episode/${s.id}?utm_source=generator&theme=0`}
                    width="100%"
                    height="152"
                    frameBorder="0"
                    allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                    loading="lazy"
                    className="rounded-lg"
                  />
                  <a
                    href={`https://open.spotify.com/episode/${s.id}`}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-2 flex items-center justify-center gap-2 w-full py-2 rounded-lg bg-green text-bg font-mono text-[10.5px] font-bold"
                  >
                    ▶ Listen on Spotify
                  </a>
                  {s.notesUrl && (
                    <a
                      href={s.notesUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-2 inline-block font-mono text-[10px] font-semibold text-red underline"
                    >
                      Download message notes (PDF) ↗
                    </a>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
      <div className="h-4" />
    </div>
  );
}
