import { useState } from 'react';

const DOC_MODES = [
  {
    id: 'prompt',
    label: 'Prompt mode',
    paramString: '?prompt=only_total_and_due_date',
    badge: '162 ms · 2 fields',
    jsonPreview: `{
  "total_amount": "$1,248.00",
  "due_date": "2026-12-28"
}`,
  },
  {
    id: 'schema',
    label: 'JSON Schema',
    paramString: '?schema=invoice_v2&strict=true',
    badge: '214 ms · typed',
    jsonPreview: `{
  "vendor": "Northbridge Logistics",
  "invoice_no": "INV-2026-0418",
  "tax_usd": 98.00,
  "total_usd": 1248.00
}`,
  },
];

export function UseCasesDemo({ onOpenAuthModal }) {
  const [modeIdx, setModeIdx] = useState(0);
  const activeMode = DOC_MODES[modeIdx];

  return (
    <section
      id="use-cases"
      className="border-t border-zinc-900/[0.08] bg-[#F8F8F7] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left: Browser/Document Window Mockup + Overlapping Dark API Pill */}
          <div className="lg:col-span-6 pb-8">
            <div className="relative">
              {/* macOS Window Frame */}
              <div className="overflow-hidden rounded-2xl border border-zinc-900/[0.09] bg-white shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_20px_50px_-14px_rgba(24,24,27,0.12)]">
                {/* Window Chrome */}
                <div className="flex items-center justify-between border-b border-zinc-900/[0.07] bg-[#F8F8F7] px-4 py-2.5">
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F56]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#FFBD2E]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#27C93F]" />
                  </div>

                  {/* Interactive Mode Switcher inside window header */}
                  <div className="flex items-center gap-1 rounded-full border border-zinc-900/[0.08] bg-[#EFEFED] p-0.5">
                    {DOC_MODES.map((m, idx) => (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => setModeIdx(idx)}
                        className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium transition-all cursor-pointer ${
                          modeIdx === idx
                            ? 'bg-white text-[#18181B] shadow-2xs'
                            : 'text-[#52525B] hover:text-[#18181B]'
                        }`}
                      >
                        {m.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Inner Document Extraction Visual */}
                <div className="bg-gradient-to-br from-[#EEF2FF] via-[#F8FAFC] to-[#FFFFFF] p-5 sm:p-6 pb-12">
                  {/* Top Document Header Banner */}
                  <div className="rounded-xl border border-[#1E3A8A]/10 bg-[#1E3A8A] p-5 text-white shadow-sm">
                    <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-wider text-blue-200">
                      <span>NORTHBRIDGE_INV_0418.PDF</span>
                      <span>PAGE 1 OF 2 · 300 DPI</span>
                    </div>
                    <h3 className="mt-2.5 text-lg font-semibold tracking-tight text-white">
                      Invoice #INV-2026-0418
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-blue-100/90">
                      Detected 2 tables, 1 tax block, and ACH settlement details with layout-aware OCR.
                    </p>

                    {/* Highlighted Detected Fields Strip */}
                    <div className="mt-4 grid grid-cols-2 gap-2.5 rounded-lg bg-white/10 p-3 backdrop-blur-xs border border-white/15">
                      <div>
                        <span className="block text-[10px] uppercase tracking-wider text-blue-200">
                          Total Amount
                        </span>
                        <span className="mt-0.5 block font-mono text-sm font-semibold tabular-nums text-white">
                          $1,248.00
                        </span>
                      </div>
                      <div>
                        <span className="block text-[10px] uppercase tracking-wider text-blue-200">
                          Due Date
                        </span>
                        <span className="mt-0.5 block font-mono text-sm font-semibold tabular-nums text-white">
                          2026-12-28
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Clean JSON Output Strip inside Window */}
                  <div className="mt-4 rounded-xl border border-zinc-900/[0.08] bg-white p-4 shadow-2xs">
                    <div className="mb-2 flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-emerald-700">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                        Validated JSON response
                      </span>
                      <span className="font-mono text-[11px] tabular-nums text-[#52525B]">
                        {activeMode.badge}
                      </span>
                    </div>
                    <pre
                      key={activeMode.id}
                      className="panel-enter overflow-x-auto font-mono text-[11.5px] leading-[1.6] text-[#18181B]"
                    >
                      <code>{activeMode.jsonPreview}</code>
                    </pre>
                  </div>
                </div>
              </div>

              {/* Floating Dark API Endpoint Pill overlapping bottom edge */}
              <div className="relative z-10 mx-auto -mt-7 w-[92%] rounded-xl border border-white/10 bg-[#18181B] px-4 py-3.5 text-center shadow-[0_18px_36px_-10px_rgba(24,24,27,0.45)]">
                <p className="font-mono text-[11.5px] sm:text-xs leading-relaxed break-all">
                  <span className="text-white">POST https://api.structa.dev/v1/parse</span>
                  <span className="text-[#93C5FD]">{activeMode.paramString}</span>
                </p>
              </div>
            </div>
          </div>

          {/* Right: Editorial API Features Copy */}
          <div className="lg:col-span-6">
            <h2 className="text-3xl font-semibold tracking-[-0.03em] text-[#18181B] sm:text-4xl [text-wrap:balance]">
              Extract clean, validated JSON
            </h2>
            <p className="mt-4 text-base leading-[1.65] text-[#52525B] max-w-[54ch]">
              Skip brittle regex templates and raw OCR dumps. Structa turns messy PDFs, scans, and
              emails into predictable JSON payloads in a single API call.
            </p>

            <div className="mt-8 space-y-6">
              {/* Feature 1 */}
              <div>
                <div className="flex items-center gap-2.5">
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    className="shrink-0 text-[#2563EB]"
                    aria-hidden="true"
                  >
                    <path
                      d="M4 6h16M4 12h10M4 18h7"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                    />
                    <circle cx="18" cy="15" r="3" stroke="currentColor" strokeWidth="1.8" />
                  </svg>
                  <h3 className="text-base font-semibold tracking-tight text-[#18181B]">
                    Prompt-guided field extraction
                  </h3>
                </div>
                <p className="mt-1.5 text-sm leading-[1.65] text-[#52525B]">
                  Pass a plain-English prompt like &ldquo;get only the total amount&rdquo; to
                  extract the exact value you need without parsing the entire document.
                </p>
              </div>

              {/* Feature 2 */}
              <div>
                <div className="flex items-center gap-2.5">
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    className="shrink-0 text-[#2563EB]"
                    aria-hidden="true"
                  >
                    <rect
                      x="3.5"
                      y="4.5"
                      width="17"
                      height="15"
                      rx="2.5"
                      stroke="currentColor"
                      strokeWidth="1.8"
                    />
                    <path
                      d="M8.5 10l-2 2 2 2M15.5 10l2 2-2 2M13 9l-2 6"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <h3 className="text-base font-semibold tracking-tight text-[#18181B]">
                    Strict JSON Schema validation
                  </h3>
                </div>
                <p className="mt-1.5 text-sm leading-[1.65] text-[#52525B]">
                  Supply a schema to guarantee exact property names, numeric types, enums, and
                  nested line-item arrays—returning null instead of guessing missing fields.
                </p>
              </div>

              {/* Feature 3 */}
              <div>
                <div className="flex items-center gap-2.5">
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    className="shrink-0 text-[#2563EB]"
                    aria-hidden="true"
                  >
                    <path
                      d="M7 3.5h7l5 5v12a1.5 1.5 0 0 1-1.5 1.5h-10.5A1.5 1.5 0 0 1 5.5 20.5v-15.5A1.5 1.5 0 0 1 7 3.5z"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M9 13h6M9 16.5h4"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                    />
                  </svg>
                  <h3 className="text-base font-semibold tracking-tight text-[#18181B]">
                    Multi-page OCR &amp; table parsing
                  </h3>
                </div>
                <p className="mt-1.5 text-sm leading-[1.65] text-[#52525B]">
                  Automatically deskews mobile receipt photos, multi-page PDF contracts, and raw
                  emails up to 100 MB with calibrated per-field confidence scores.
                </p>
              </div>
            </div>

            {/* CTA Row matching ScreenshotOne */}
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onOpenAuthModal?.('signup')}
                className="inline-flex items-center gap-2 rounded-lg bg-[#2563EB] px-5 py-3 text-sm font-medium text-white shadow-[0_6px_18px_-4px_rgba(37,99,235,0.4)] hover:bg-[#1D4ED8] active:scale-[0.98] transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2"
              >
                <span>Get started for free</span>
                <span aria-hidden="true">&rarr;</span>
              </button>
              <span className="text-sm text-[#52525B]">100 free extractions per month.</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
