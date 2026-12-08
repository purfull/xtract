import { useState } from 'react';

const FAQ_ITEMS = [
  {
    id: 'formats',
    question: 'Which document formats and file sizes are supported?',
    answer:
      'Structa accepts native and scanned PDFs, PNG, JPG, WEBP, TIFF, DOCX, and raw email files (.eml / .msg). Free plans support files up to 10 MB, while Pro and Scale plans support documents up to 100 MB per request.',
  },
  {
    id: 'prompt-vs-schema',
    question: 'How does prompt-guided extraction differ from JSON Schema mode?',
    answer:
      'Pass a natural-language prompt like "get only the total amount" when you want fast, targeted fields without maintaining schemas. For strict production contracts, pass a JSON Schema to enforce exact keys, types, enums, and nested line-item arrays—or combine both in the same POST /v1/parse call.',
  },
  {
    id: 'data-retention',
    question: 'Do you store uploaded documents or train models on our data?',
    answer:
      'We never train models on customer documents. With Zero Data Retention enabled on Pro and Scale plans, uploaded files and extracted payloads are processed strictly in ephemeral memory and discarded immediately after the response is returned.',
  },
  {
    id: 'latency-async',
    question: 'How fast is extraction for single invoices vs. multi-page contracts?',
    answer:
      'Single-page invoices and receipts typically return synchronously in 600–900 ms. For 50+ page contracts or batch folders, pass a webhook_url parameter to run extraction asynchronously with HMAC-signed completion events.',
  },
  {
    id: 'missing-fields',
    question: 'What happens when a requested field is missing from a document?',
    answer:
      'Structa returns null rather than guessing or fabricating values. Every response also includes a calibrated confidence score and optional page coordinates so your pipeline can automatically route low-confidence edge cases for review.',
  },
  {
    id: 'billing',
    question: 'How is usage metered and what happens if I exceed my monthly limit?',
    answer:
      'Usage is metered per document page extracted rather than token count, keeping costs predictable across dense tables and scans. You can configure soft alerts or hard monthly spend caps directly in your dashboard.',
  },
];

export function FAQ() {
  const [openId, setOpenId] = useState('formats');

  const toggleItem = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      className="border-t border-zinc-900/[0.08] bg-[#FBFBFA] py-28 sm:py-36"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Editorial Intro */}
          <div className="lg:col-span-5">
            <p className="text-xs font-medium uppercase tracking-wider text-[#2563EB]">
              FAQ
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-[#18181B] sm:text-4xl [text-wrap:balance]">
              Answers before you ship to production.
            </h2>
            <p className="mt-4 max-w-md text-base leading-[1.65] text-[#52525B]">
              Everything engineering and finance teams ask about accuracy, data privacy, latency, and predictable page-based pricing.
            </p>

            <div className="mt-8 inline-flex items-center gap-2 rounded-xl border border-zinc-900/[0.08] bg-white px-4 py-3 text-xs text-[#52525B] shadow-[0_2px_10px_-4px_rgba(0,0,0,0.04)]">
              <span className="h-2 w-2 rounded-full bg-[#2563EB]" aria-hidden="true" />
              <span>
                Need custom throughput or a BAA?{' '}
                <a
                  href="#pricing"
                  className="font-medium text-[#18181B] underline decoration-zinc-900/20 underline-offset-4 hover:decoration-[#2563EB]"
                >
                  See Scale plan details
                </a>
              </span>
            </div>
          </div>

          {/* Right Accordion List */}
          <div className="lg:col-span-7">
            <div className="surface-card divide-y divide-zinc-900/[0.08] rounded-2xl overflow-hidden">
              {FAQ_ITEMS.map((item) => {
                const isOpen = openId === item.id;
                return (
                  <div key={item.id} className="bg-white transition-colors">
                    <button
                      type="button"
                      onClick={() => toggleItem(item.id)}
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${item.id}`}
                      id={`faq-trigger-${item.id}`}
                      className="flex w-full items-center justify-between gap-6 px-6 py-5 text-left sm:px-7 sm:py-6 cursor-pointer hover:bg-[#FBFBFA] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#2563EB]"
                    >
                      <span className="text-[15px] font-medium leading-snug tracking-[-0.01em] text-[#18181B] sm:text-base">
                        {item.question}
                      </span>
                      <span
                        aria-hidden="true"
                        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition-colors ${
                          isOpen
                            ? 'border-[#2563EB]/25 bg-[#2563EB]/[0.08] text-[#2563EB]'
                            : 'border-zinc-900/[0.08] bg-[#FBFBFA] text-[#52525B]'
                        }`}
                      >
                        <svg
                          width="14"
                          height="14"
                          viewBox="0 0 14 14"
                          fill="none"
                          className={`transition-transform duration-200 ${
                            isOpen ? 'rotate-45' : 'rotate-0'
                          }`}
                        >
                          <path
                            d="M7 2.5V11.5M2.5 7H11.5"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                          />
                        </svg>
                      </span>
                    </button>

                    {isOpen && (
                      <div
                        id={`faq-panel-${item.id}`}
                        role="region"
                        aria-labelledby={`faq-trigger-${item.id}`}
                        className="panel-enter px-6 pb-6 sm:px-7 sm:pb-6"
                      >
                        <p className="text-sm leading-[1.7] text-[#52525B] max-w-[62ch]">
                          {item.answer}
                        </p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
