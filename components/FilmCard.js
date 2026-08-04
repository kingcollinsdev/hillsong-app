export default function FilmCard({ eyebrow, title, duration }) {
  return (
    <div className="rounded-xl overflow-hidden relative h-[148px] bg-ink">
      <div className="absolute right-3.5 top-3 font-mono bg-white/10 border border-white/25 px-2 py-1 rounded-md text-[10px] text-bg z-10">
        {duration}
      </div>
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-[46px] h-[46px] rounded-full bg-white/10 border border-white/35 flex items-center justify-center">
          <svg viewBox="0 0 24 24" width="16" height="16" className="ml-0.5">
            <path d="M8 5v14l11-7z" fill="#F7F1E3" />
          </svg>
        </div>
      </div>
      <div className="absolute left-4 bottom-3.5 text-bg z-10">
        <div className="font-mono text-[10px] uppercase tracking-wider text-white/60">{eyebrow}</div>
        <h3 className="font-serif italic text-[19px] mt-1">{title}</h3>
      </div>
    </div>
  );
}
