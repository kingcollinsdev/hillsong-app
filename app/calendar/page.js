'use client';

import { useEffect, useState } from 'react';
import TicketCard from '@/components/TicketCard';

const WEEK = [
  { dow: 'MO', num: 27, today: false, hasEvent: false },
  { dow: 'TU', num: 28, today: false, hasEvent: false },
  { dow: 'WE', num: 29, today: false, hasEvent: false },
  { dow: 'TH', num: 30, today: false, hasEvent: false },
  { dow: 'FR', num: 31, today: true, hasEvent: false },
  { dow: 'SA', num: 1, today: false, hasEvent: false },
  { dow: 'SU', num: 2, today: false, hasEvent: true },
];

export default function CalendarPage() {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    fetch('/api/events')
      .then((res) => res.json())
      .then(setEvents);
  }, []);

  return (
    <div>
      <div className="px-[22px] pt-4">
        <div className="font-mono text-[10px] font-semibold uppercase tracking-widest text-mist">What&apos;s on</div>
        <div className="font-serif italic text-[26px] mt-1">Calendar</div>
        <div className="flex items-center justify-between mt-4">
          <button className="w-7 h-7 rounded-lg bg-paper border border-line flex items-center justify-center">
            <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="#211C15" strokeWidth="2.2">
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>
          <strong className="font-serif italic text-[17px]">Aug–Sep 2026</strong>
          <button className="w-7 h-7 rounded-lg bg-paper border border-line flex items-center justify-center">
            <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="#211C15" strokeWidth="2.2">
              <path d="M9 18l6-6-6-6" />
            </svg>
          </button>
        </div>
      </div>

      <div className="flex gap-1.5 px-[22px] pt-4 pb-1 overflow-x-auto">
        {WEEK.map((d) => (
          <div
            key={d.dow + d.num}
            className={`shrink-0 w-[42px] h-[58px] rounded-lg flex flex-col items-center justify-center gap-1 border ${
              d.today ? 'bg-green border-green' : 'bg-paper border-line'
            }`}
          >
            <span className={`font-mono text-[8.5px] font-semibold ${d.today ? 'text-white/70' : 'text-mist'}`}>{d.dow}</span>
            <span className={`text-[14px] font-extrabold ${d.today ? 'text-bg' : 'text-ink'}`}>{d.num}</span>
            {d.hasEvent && <span className="w-[3.5px] h-[3.5px] rounded-full bg-red" />}
          </div>
        ))}
      </div>

      <div className="flex items-baseline justify-between px-[22px] pt-5 pb-3">
        <h2 className="font-serif italic text-[21px]">Upcoming</h2>
      </div>

      <div className="px-[22px]">
        {events.length === 0 && (
          <div className="text-center text-mist font-mono text-xs py-6">Loading events…</div>
        )}
        {events.map((evt) => (
          <TicketCard key={evt.id} event={evt} />
        ))}

        <div className="mt-4 mb-2 p-4 rounded-xl bg-paper border border-line">
          <p className="font-mono text-[9.5px] text-mist uppercase tracking-wide mb-2">Subscribe for automatic updates</p>
          <div className="flex gap-2">
            <a
              href="webcal://www.hillsongberlin.de/events/?ical=1"
              className="flex-1 text-center font-mono text-[10.5px] font-semibold px-3 py-2 rounded-lg bg-ink text-bg"
            >
              iCal
            </a>
            <a
              href="https://www.google.com/calendar/render?cid=webcal%3A%2F%2Fwww.hillsongberlin.de%2F%3Fpost_type%3Dtribe_events%26ical%3D1%26eventDisplay%3Dlist"
              target="_blank"
              rel="noreferrer"
              className="flex-1 text-center font-mono text-[10.5px] font-semibold px-3 py-2 rounded-lg bg-green text-bg"
            >
              Google Calendar
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
