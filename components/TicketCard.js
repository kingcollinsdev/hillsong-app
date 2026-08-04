import { colorFor } from './colors';

export default function TicketCard({ event }) {
  const c = colorFor(event.color);
  const d = new Date(event.date);
  const day = d.toLocaleDateString('en-GB', { day: '2-digit' });
  const month = d.toLocaleDateString('en-GB', { month: 'short' });

  return (
    <div className="mx-0 mb-3 rounded-xl bg-paper border border-line flex relative overflow-hidden ticket-notch">
      <div
        className="w-14 shrink-0 flex flex-col items-center justify-center text-[#F7F1E3]"
        style={{ background: c.bg }}
      >
        <span className="font-serif italic text-[19px] leading-none">{day}</span>
        <span className="font-mono text-[8.5px] font-semibold uppercase mt-0.5 tracking-wide">{month}</span>
      </div>
      <div className="border-l-[1.5px] border-dashed border-line my-2.5" />
      <a
        href={event.link || undefined}
        target={event.link?.startsWith('http') ? '_blank' : undefined}
        rel="noreferrer"
        className="p-3.5 flex-1 block"
      >
        <h4 className="text-[13.5px] font-bold">{event.title}</h4>
        {event.subtitle && <p className="text-[10.5px] text-mist mt-0.5">{event.subtitle}</p>}
        <p className="font-mono text-[9.5px] text-mist mt-1 flex items-center gap-1">
          {event.time} · {event.location}
        </p>
        <span
          className="font-mono text-[8.5px] font-semibold uppercase tracking-wide px-1.5 py-0.5 rounded-full mt-1.5 inline-block"
          style={{ background: c.tint, color: c.text }}
        >
          {event.tag}
        </span>
      </a>
    </div>
  );
}
