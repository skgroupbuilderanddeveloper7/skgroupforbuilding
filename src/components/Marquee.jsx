import { marqueeItems } from '../data/projectData.js';

export default function Marquee() {
  const row = [...marqueeItems, ...marqueeItems];
  return (
    <div className="overflow-hidden border-y-2 border-gold bg-gold-gradient py-4" aria-hidden="true">
      <div className="flex w-max animate-marquee whitespace-nowrap">
        {[0, 1].map((k) => (
          <div key={k} className="flex shrink-0 items-center">
            {row.map((t, i) => (
              <span key={`${k}-${i}`} className="flex items-center font-display text-2xl font-bold text-navy sm:text-3xl">
                <span className="px-8">{t}</span><span className="text-forest">✦</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
