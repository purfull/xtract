import { ScrollReveal } from './MotionPrimitives';

export function Testimonial() {
  return (
    <section className="border-t border-zinc-900/[0.08] py-28 sm:py-36">
      <div className="mx-auto max-w-4xl px-6 lg:px-8">
        <ScrollReveal>
          <figure className="relative">
            <span
              aria-hidden="true"
              className="block font-serif text-6xl leading-none text-[#2563EB]/25 select-none sm:text-7xl"
            >
              “
            </span>
            <blockquote className="mt-2 font-serif text-2xl leading-[1.4] tracking-[-0.015em] text-[#18181B] sm:text-3xl lg:text-[2.25rem]">
              We replaced 1,400 lines of brittle OCR glue with a single Structa endpoint. Our weekly
              freight invoice reconciliation dropped from 14 hours to 12 minutes, with zero
              schema failures in production.
            </blockquote>
            <figcaption className="mt-8 flex flex-wrap items-center gap-3 text-sm text-[#52525B]">
              <span className="font-semibold text-[#18181B]">Elena Vance</span>
              <span aria-hidden="true">·</span>
              <span>VP of Finance Operations, Northbridge Logistics</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono text-xs tabular-nums text-[#18181B]">
                42,000+ invoices / mo
              </span>
            </figcaption>
          </figure>
        </ScrollReveal>
      </div>
    </section>
  );
}
