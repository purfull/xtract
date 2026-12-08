import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Check } from 'lucide-react';
import {
  EASE_EDITORIAL,
  EditorialButton,
  ScrollReveal,
  SPRING_TACTILE,
  VIEWPORT_EDITORIAL,
} from './MotionPrimitives';

interface PricingProps {
  onSelectPlan: (planName: string) => void;
}

const PLANS = [
  {
    name: 'Free',
    audience: 'For prototyping and side projects',
    monthly: 0,
    yearly: 0,
    cta: 'Get free API key',
    highlighted: false,
    limits: [
      '100 extractions / month',
      'Up to 10 MB per document',
      'Prompt & JSON Schema modes',
      '2 concurrent requests',
      'Community Discord support',
    ],
  },
  {
    name: 'Pro',
    audience: 'For production apps and finance ops',
    monthly: 49,
    yearly: 39,
    cta: 'Start Pro trial',
    highlighted: true,
    limits: [
      '10,000 extractions / month',
      'Up to 100 MB per document',
      'Signed webhooks & async jobs',
      '25 concurrent requests',
      'Zero data retention toggle',
    ],
  },
  {
    name: 'Scale',
    audience: 'For high-volume document pipelines',
    monthly: 199,
    yearly: 159,
    cta: 'Start Scale plan',
    highlighted: false,
    limits: [
      '100,000 extractions / month',
      'Batch folder ingestion API',
      'Custom SLA & 100+ concurrency',
      'Dedicated VPC & BAA options',
      'Priority engineering support',
    ],
  },
];

export function Pricing({ onSelectPlan }: PricingProps) {
  const shouldReduceMotion = useReducedMotion();
  const [yearly, setYearly] = useState(true);

  return (
    <section
      id="pricing"
      className="border-t border-zinc-900/[0.08] bg-[#F8F8F7] py-28 sm:py-36"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <ScrollReveal className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-xl">
            <p className="text-xs font-medium uppercase tracking-wider text-[#2563EB]">Pricing</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-[#18181B] sm:text-4xl [text-wrap:balance]">
              Transparent pricing that scales with volume.
            </h2>
            <p className="mt-3 text-base leading-[1.65] text-[#52525B]">
              Start with 100 free pages every month. Upgrade only when your pipeline goes live.
            </p>
          </div>

          {/* Monthly / Yearly Toggle */}
          <div className="inline-flex items-center gap-1 rounded-full border border-zinc-900/[0.08] bg-[#F4F4F2] p-1 self-start lg:self-auto">
            <button
              type="button"
              onClick={() => setYearly(false)}
              className={`relative rounded-full px-4 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${
                !yearly ? 'text-[#18181B]' : 'text-[#52525B] hover:text-[#18181B]'
              }`}
            >
              {!yearly && (
                <motion.span
                  layoutId="pricing-cadence-pill"
                  transition={SPRING_TACTILE}
                  className="absolute inset-0 rounded-full bg-white shadow-[0_1px_3px_rgba(0,0,0,0.08)]"
                />
              )}
              <span className="relative z-10">Monthly</span>
            </button>

            <button
              type="button"
              onClick={() => setYearly(true)}
              className={`relative rounded-full px-4 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${
                yearly ? 'text-[#18181B]' : 'text-[#52525B] hover:text-[#18181B]'
              }`}
            >
              {yearly && (
                <motion.span
                  layoutId="pricing-cadence-pill"
                  transition={SPRING_TACTILE}
                  className="absolute inset-0 rounded-full bg-white shadow-[0_1px_3px_rgba(0,0,0,0.08)]"
                />
              )}
              <span className="relative z-10">Yearly · Save 20%</span>
            </button>
          </div>
        </ScrollReveal>

        {/* Pricing Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3 lg:items-stretch">
          {PLANS.map((plan, idx) => {
            const price = yearly ? plan.yearly : plan.monthly;
            return (
              <motion.div
                key={plan.name}
                initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_EDITORIAL}
                transition={{ duration: 0.45, delay: idx * 0.07, ease: EASE_EDITORIAL }}
                className={`flex h-full flex-col justify-between rounded-2xl bg-white p-7 sm:p-9 transition-colors ${
                  plan.highlighted
                    ? 'border border-[#2563EB] shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_18px_40px_-14px_rgba(37,99,235,0.16)]'
                    : 'surface-card'
                }`}
              >
                <div>
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="text-lg font-semibold tracking-tight text-[#18181B]">
                      {plan.name}
                    </h3>
                    {plan.highlighted && (
                      <span className="text-xs font-medium text-[#2563EB]">Recommended</span>
                    )}
                  </div>
                  <p className="mt-1.5 text-sm text-[#52525B]">{plan.audience}</p>

                  <div className="mt-7 flex items-baseline gap-1.5 border-b border-zinc-900/[0.08] pb-7">
                    <div className="relative flex h-11 items-baseline overflow-hidden">
                      <AnimatePresence mode="popLayout" initial={false}>
                        <motion.span
                          key={`${plan.name}-${price}`}
                          initial={shouldReduceMotion ? { opacity: 1 } : { y: 18, opacity: 0 }}
                          animate={{ y: 0, opacity: 1 }}
                          exit={shouldReduceMotion ? { opacity: 0 } : { y: -18, opacity: 0 }}
                          transition={SPRING_TACTILE}
                          className="text-4xl font-semibold tracking-tight tabular-nums text-[#18181B]"
                        >
                          ${price}
                        </motion.span>
                      </AnimatePresence>
                    </div>
                    <span className="text-sm text-[#52525B]">
                      / month{yearly && price > 0 ? ', billed yearly' : ''}
                    </span>
                  </div>

                  <ul className="mt-7 space-y-3.5 text-sm text-[#18181B]">
                    {plan.limits.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <Check
                          className={`mt-0.5 h-4 w-4 shrink-0 ${
                            plan.highlighted ? 'text-[#2563EB]' : 'text-[#52525B]'
                          }`}
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-9">
                  <EditorialButton
                    variant={plan.highlighted ? 'cobalt' : 'outline'}
                    onClick={() => onSelectPlan(plan.name)}
                    className="w-full py-3 text-sm"
                  >
                    {plan.cta}
                  </EditorialButton>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
