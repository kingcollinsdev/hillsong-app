'use client';

import { useEffect, useState } from 'react';
import { colorFor } from './colors';

const POSITIONS = [
  { r: -4, x: 0, y: 0, z: 30, op: 1 },
  { r: 4, x: 10, y: 6, z: 20, op: 1 },
  { r: 10, x: 20, y: 12, z: 10, op: 0.9 },
];

export default function ResourceDeck() {
  const [cards, setCards] = useState([]);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    fetch('/api/resources')
      .then((res) => res.json())
      .then((data) => setCards(data));
  }, []);

  if (cards.length === 0) {
    return <div className="h-[150px] flex items-center justify-center text-mist text-sm font-mono">Loading cards…</div>;
  }

  function shuffle() {
    setExiting(true);
    setTimeout(() => {
      setCards((prev) => [...prev.slice(1), prev[0]]);
      setExiting(false);
    }, 220);
  }

  const visible = cards.slice(0, 3);

  return (
    <div className="flex justify-center px-0">
      <div className="relative w-full max-w-[280px] h-[150px]">
        {visible.map((card, i) => {
          const pos = POSITIONS[i];
          const c = colorFor(card.color);
          const isTop = i === 0;
          return (
            <div
              key={card.id}
              onClick={isTop ? shuffle : undefined}
              className="absolute inset-0 rounded-2xl p-4 border border-line flex flex-col justify-between shadow-[0_10px_22px_-12px_rgba(33,28,21,0.18)] transition-transform duration-[380ms] ease-out cursor-pointer"
              style={{
                background: c.tint,
                zIndex: pos.z,
                opacity: isTop && exiting ? 0 : pos.op,
                transform: isTop && exiting
                  ? 'translate(60px,-30px) rotate(-18deg)'
                  : `rotate(${pos.r}deg) translate(${pos.x}px, ${pos.y}px)`,
                transition: isTop && exiting
                  ? 'transform .4s cubic-bezier(.3,.6,.3,1), opacity .35s'
                  : undefined,
              }}
            >
              <div className="flex justify-between items-start">
                <span
                  className="font-mono text-[9px] font-semibold uppercase tracking-wider px-2 py-1 rounded-full"
                  style={{ background: c.bg, color: '#F7F1E3' }}
                >
                  {card.tag}
                </span>
                <span className="font-mono text-[9px] opacity-55" style={{ color: c.text }}>
                  0{i + 1}
                </span>
              </div>
              <div>
                <h3 className="font-serif italic text-[22px] leading-tight" style={{ color: c.text }}>
                  {card.title}
                </h3>
                <div className="flex items-end justify-between mt-1">
                  <p className="text-[11px] opacity-75" style={{ color: c.text }}>
                    {card.subtitle}
                  </p>
                  {isTop && card.link && (
                    <a
                      href={card.link}
                      target={card.link.startsWith('http') ? '_blank' : undefined}
                      rel="noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="font-mono text-[9px] font-semibold underline shrink-0"
                      style={{ color: c.text }}
                    >
                      open ↗
                    </a>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
