export default function SectionHeading({ eyebrow, title, subtitle, light = false, align = 'center' }) {
  const center = align === 'center';
  return (
    <div className={`mb-10 max-w-2xl sm:mb-14 ${center ? 'mx-auto text-center' : ''}`}>
      {eyebrow && (
        <p className={`mb-3 flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.26em] sm:text-xs ${center ? 'justify-center' : ''} ${light ? 'text-gold-light' : 'text-gold-dark'}`}>
          <span className="h-px w-7 bg-current opacity-60" />{eyebrow}{center && <span className="h-px w-7 bg-current opacity-60" />}
        </p>
      )}
      <h2 className={`text-[2rem] font-bold leading-[1.1] min-[400px]:text-4xl sm:text-5xl ${light ? 'text-white' : 'text-navy'}`}>{title}</h2>
      <div className={`mt-5 flex items-center gap-2 ${center ? 'justify-center' : ''}`} aria-hidden="true">
        <span className="h-px w-12 bg-gold" /><span className="h-1.5 w-1.5 rotate-45 bg-gold" /><span className="h-px w-12 bg-gold" />
      </div>
      {subtitle && <p className={`mt-5 text-base leading-relaxed sm:text-lg ${light ? 'text-white/75' : 'text-ink/70'}`}>{subtitle}</p>}
    </div>
  );
}
