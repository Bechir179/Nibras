/**
 * Illustrative, data-inspired graphic: past sales (solid), a forecast (dashed)
 * with an uncertainty band, and a reorder threshold. It shows the idea only;
 * it is not real data, and is labelled as an illustration for screen readers.
 */
export function HeroGraphic() {
  const past = "M20 190 L60 170 L100 182 L140 150 L180 160 L220 128 L260 140 L300 112";
  const forecast = "M300 112 L340 98 L380 108 L420 84 L460 92";
  const band = "M300 112 L340 80 L380 86 L420 58 L460 62 L460 122 L420 110 L380 130 L340 116 L300 112 Z";
  return (
    <figure className="relative rounded-2xl border border-white/10 bg-navy/60 p-5 shadow-2xl shadow-black/30 backdrop-blur">
      <div className="flex items-center justify-between text-xs text-white/60">
        <span>Product demand · weekly</span>
        <span className="rounded-full bg-white/10 px-2 py-0.5">Illustration</span>
      </div>
      <svg viewBox="0 0 480 240" className="mt-3 w-full" role="img" aria-label="Illustration of a sales history line followed by a forecast with an uncertainty band">
        {[60, 110, 160, 210].map((y) => (
          <line key={y} x1="20" x2="460" y1={y} y2={y} stroke="white" strokeOpacity=".06" />
        ))}
        <line x1="300" x2="300" y1="30" y2="215" stroke="white" strokeOpacity=".2" strokeDasharray="3 4" />
        <text x="306" y="42" fill="white" fillOpacity=".5" fontSize="11">today</text>
        <path d={band} fill="#14a3a3" fillOpacity=".14" />
        <path d={past} className="draw" fill="none" stroke="#9fb3c8" strokeWidth="2.5" strokeLinejoin="round" />
        <path d={forecast} fill="none" stroke="#14a3a3" strokeWidth="2.5" strokeDasharray="6 6" />
        <line x1="20" x2="460" y1="196" y2="196" stroke="#e8b04b" strokeOpacity=".6" strokeDasharray="2 4" />
        <text x="24" y="212" fill="#e8b04b" fillOpacity=".8" fontSize="11">reorder threshold</text>
        <circle cx="460" cy="92" r="5" fill="#14a3a3" />
      </svg>
      <figcaption className="mt-3 grid grid-cols-3 gap-3 text-xs">
        {[
          ["Forecast", "next 4 weeks"],
          ["Risk", "stockout / overstock"],
          ["Action", "what to reorder"],
        ].map(([a, b]) => (
          <span key={a} className="rounded-lg bg-white/5 px-3 py-2">
            <span className="block font-semibold text-teal">{a}</span>
            <span className="text-white/60">{b}</span>
          </span>
        ))}
      </figcaption>
    </figure>
  );
}
