import { ScrollReveal } from './MotionPrimitives';

const LOGOS = [
  {
    name: 'Northbridge',
    svg: (
      <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true">
        <path d="M10 2L13 8L19 10L13 12L10 18L7 12L1 10L7 8L10 2Z" fill="currentColor" />
      </svg>
    ),
  },
  {
    name: 'Ledgerflow',
    svg: (
      <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true">
        <rect x="2" y="3" width="6" height="14" rx="1.5" fill="currentColor" />
        <rect x="11" y="7" width="7" height="10" rx="1.5" fill="currentColor" fillOpacity="0.45" />
      </svg>
    ),
  },
  {
    name: 'FreightOS',
    svg: (
      <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true">
        <path d="M3 5H13L17 10L13 15H3V5Z" stroke="currentColor" strokeWidth="2" />
        <circle cx="8" cy="10" r="2" fill="currentColor" />
      </svg>
    ),
  },
  {
    name: 'ClearClause',
    svg: (
      <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true">
        <circle cx="8" cy="10" r="5" stroke="currentColor" strokeWidth="2" />
        <circle cx="13" cy="10" r="5" stroke="currentColor" strokeWidth="2" strokeOpacity="0.45" />
      </svg>
    ),
  },
  {
    name: 'HarborPay',
    svg: (
      <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true">
        <path d="M4 4V16M16 4V16M4 10H16" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    name: 'Meridian',
    svg: (
      <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true">
        <path d="M3 15L8 5L12 11L17 4" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
];

export function LogoStrip() {
  return (
    <section className="border-y border-zinc-900/[0.08] bg-[#F8F8F7] py-12 sm:py-14">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <ScrollReveal className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <p className="text-xs font-medium text-[#52525B] max-w-[26ch] leading-relaxed shrink-0">
            Trusted by engineering and finance teams processing millions of documents
          </p>

          <div className="grid grid-cols-2 gap-x-8 gap-y-5 sm:grid-cols-3 lg:flex lg:flex-wrap lg:items-center lg:gap-10">
            {LOGOS.map((logo) => (
              <div
                key={logo.name}
                className="flex items-center gap-2 text-zinc-400 transition-colors hover:text-zinc-600 select-none"
              >
                {logo.svg}
                <span className="text-sm font-semibold tracking-tight whitespace-nowrap">
                  {logo.name}
                </span>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
