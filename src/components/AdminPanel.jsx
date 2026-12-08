import { useState } from 'react';

const API_KEYS = [
  {
    name: 'Prod ERP Pipeline',
    prefix: 'st_live_98a7...f2c1',
    usage: '14,820 pages',
    cap: '20,000 cap',
    status: 'Active',
  },
  {
    name: 'AP Invoice Webhook',
    prefix: 'st_live_44d1...8b09',
    usage: '3,600 pages',
    cap: '10,000 cap',
    status: 'Active',
  },
  {
    name: 'Staging Sandbox',
    prefix: 'st_test_19c4...e31a',
    usage: '412 pages',
    cap: '1,000 cap',
    status: 'Scoped',
  },
];

export function AdminPanel({ onOpenAuthModal }) {
  const [zeroRetention, setZeroRetention] = useState(true);
  const [activeTab, setActiveTab] = useState('keys');

  return (
    <section
      id="admin-panel"
      className="border-t border-zinc-900/[0.08] bg-[#FBFBFA] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left: Editorial Admin Panel Copy */}
          <div className="lg:col-span-6 order-2 lg:order-1">
            <h2 className="text-3xl font-semibold tracking-[-0.03em] text-[#18181B] sm:text-4xl [text-wrap:balance]">
              Control keys, usage, and privacy in one admin panel
            </h2>
            <p className="mt-4 text-base leading-[1.65] text-[#52525B] max-w-[54ch]">
              Monitor extraction throughput in real time, scope API keys per environment, and
              enforce zero data retention across every document workflow from one clean console.
            </p>

            <div className="mt-8 space-y-6">
              {/* Admin Feature 1 */}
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
                    <circle cx="8" cy="14" r="4" stroke="currentColor" strokeWidth="1.8" />
                    <path
                      d="M11.5 11.5L19 4m0 0h-3.5M19 4v3.5M16 7l2 2"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <h3 className="text-base font-semibold tracking-tight text-[#18181B]">
                    Scoped API keys &amp; spend caps
                  </h3>
                </div>
                <p className="mt-1.5 text-sm leading-[1.65] text-[#52525B]">
                  Issue separate live and sandbox keys per service, set hard monthly page limits,
                  and rotate or revoke credentials instantly without downtime.
                </p>
              </div>

              {/* Admin Feature 2 */}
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
                      d="M4 17l5-5 4 4 7-8"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M16 8h4v4"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <h3 className="text-base font-semibold tracking-tight text-[#18181B]">
                    Live request &amp; webhook inspector
                  </h3>
                </div>
                <p className="mt-1.5 text-sm leading-[1.65] text-[#52525B]">
                  Track latency, per-field confidence scores, and async webhook deliveries in real
                  time—with one-click payload replay when downstream endpoints fail.
                </p>
              </div>

              {/* Admin Feature 3 */}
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
                      d="M12 3l7 3v5.5c0 4.5-3 8.2-7 9.5-4-1.3-7-5-7-9.5V6l7-3z"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M9.5 12l1.8 1.8 3.5-3.8"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <h3 className="text-base font-semibold tracking-tight text-[#18181B]">
                    Zero data retention toggle
                  </h3>
                </div>
                <p className="mt-1.5 text-sm leading-[1.65] text-[#52525B]">
                  Enforce ephemeral in-memory processing across your workspace so uploaded files and
                  extracted outputs are wiped immediately after each response.
                </p>
              </div>
            </div>

            {/* CTA Row */}
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onOpenAuthModal?.('signup')}
                className="inline-flex items-center gap-2 rounded-lg bg-[#2563EB] px-5 py-3 text-sm font-medium text-white shadow-[0_6px_18px_-4px_rgba(37,99,235,0.4)] hover:bg-[#1D4ED8] active:scale-[0.98] transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2"
              >
                <span>Open admin console</span>
                <span aria-hidden="true">&rarr;</span>
              </button>
              <span className="text-sm text-[#52525B]">
                Team roles &amp; audit logs included.
              </span>
            </div>
          </div>

          {/* Right: Admin Console Browser Window + Overlapping Dark Policy Pill */}
          <div className="lg:col-span-6 order-1 lg:order-2 pb-8">
            <div className="relative">
              <div className="overflow-hidden rounded-2xl border border-zinc-900/[0.09] bg-white shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_20px_50px_-14px_rgba(24,24,27,0.12)]">
                {/* macOS Window Bar */}
                <div className="flex items-center justify-between border-b border-zinc-900/[0.07] bg-[#F8F8F7] px-4 py-2.5">
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F56]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#FFBD2E]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#27C93F]" />
                  </div>
                  <span className="rounded-md border border-zinc-900/[0.06] bg-white px-3 py-0.5 font-mono text-[11px] text-[#52525B]">
                    app.structa.dev/admin
                  </span>
                  <span className="text-[11px] font-medium text-emerald-700">Live</span>
                </div>

                {/* Inner Admin Panel UI */}
                <div className="bg-[#FBFBFA] p-5 sm:p-6 pb-12">
                  {/* Workspace Header + Zero Retention Interactive Toggle */}
                  <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-zinc-900/[0.08] bg-white p-3.5">
                    <div>
                      <p className="text-xs font-semibold text-[#18181B]">
                        Acme FinOps · Workspace
                      </p>
                      <p className="text-[11px] text-[#52525B]">
                        Pro Plan · 18,420 / 25,000 pages used
                      </p>
                    </div>

                    <button
                      type="button"
                      role="switch"
                      aria-checked={zeroRetention}
                      onClick={() => setZeroRetention((prev) => !prev)}
                      className="inline-flex items-center gap-2 rounded-full border border-zinc-900/[0.08] bg-[#F8F8F7] px-3 py-1.5 text-[11px] font-medium text-[#18181B] cursor-pointer hover:bg-zinc-200/50 transition-colors"
                    >
                      <span>Zero retention</span>
                      <span
                        className={`relative inline-flex h-4 w-7 items-center rounded-full transition-colors ${
                          zeroRetention ? 'bg-[#2563EB]' : 'bg-zinc-300'
                        }`}
                      >
                        <span
                          className={`inline-block h-3 w-3 transform rounded-full bg-white transition-transform ${
                            zeroRetention ? 'translate-x-3.5' : 'translate-x-0.5'
                          }`}
                        />
                      </span>
                    </button>
                  </div>

                  {/* Stats Strip */}
                  <div className="mt-3 grid grid-cols-3 gap-2.5">
                    <div className="rounded-xl border border-zinc-900/[0.07] bg-white p-3">
                      <span className="block text-[10px] uppercase tracking-wider text-[#52525B]">
                        Pages (30d)
                      </span>
                      <span className="mt-1 block font-mono text-base font-semibold tabular-nums text-[#18181B]">
                        18,420
                      </span>
                    </div>
                    <div className="rounded-xl border border-zinc-900/[0.07] bg-white p-3">
                      <span className="block text-[10px] uppercase tracking-wider text-[#52525B]">
                        Success rate
                      </span>
                      <span className="mt-1 block font-mono text-base font-semibold tabular-nums text-emerald-700">
                        99.98%
                      </span>
                    </div>
                    <div className="rounded-xl border border-zinc-900/[0.07] bg-white p-3">
                      <span className="block text-[10px] uppercase tracking-wider text-[#52525B]">
                        p95 latency
                      </span>
                      <span className="mt-1 block font-mono text-base font-semibold tabular-nums text-[#18181B]">
                        214 ms
                      </span>
                    </div>
                  </div>

                  {/* Sub-tabs: API Keys vs Webhook Logs */}
                  <div className="mt-3 rounded-xl border border-zinc-900/[0.08] bg-white overflow-hidden">
                    <div className="flex items-center justify-between border-b border-zinc-900/[0.06] bg-[#F8F8F7] px-3.5 py-2">
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => setActiveTab('keys')}
                          className={`rounded-md px-2.5 py-1 text-[11px] font-medium cursor-pointer transition-colors ${
                            activeTab === 'keys'
                              ? 'bg-white text-[#18181B] shadow-2xs'
                              : 'text-[#52525B] hover:text-[#18181B]'
                          }`}
                        >
                          API Keys
                        </button>
                        <button
                          type="button"
                          onClick={() => setActiveTab('webhooks')}
                          className={`rounded-md px-2.5 py-1 text-[11px] font-medium cursor-pointer transition-colors ${
                            activeTab === 'webhooks'
                              ? 'bg-white text-[#18181B] shadow-2xs'
                              : 'text-[#52525B] hover:text-[#18181B]'
                          }`}
                        >
                          Webhook Logs
                        </button>
                      </div>
                      <span className="font-mono text-[10px] text-[#52525B]">
                        {zeroRetention ? 'Ephemeral memory' : '24h debug logs'}
                      </span>
                    </div>

                    {activeTab === 'keys' ? (
                      <div className="divide-y divide-zinc-900/[0.06]">
                        {API_KEYS.map((keyItem) => (
                          <div
                            key={keyItem.prefix}
                            className="flex items-center justify-between gap-2 px-3.5 py-2.5 text-xs"
                          >
                            <div>
                              <p className="font-medium text-[#18181B]">{keyItem.name}</p>
                              <p className="font-mono text-[11px] text-[#52525B]">
                                {keyItem.prefix}
                              </p>
                            </div>
                            <div className="text-right">
                              <p className="font-mono text-[11px] tabular-nums text-[#18181B]">
                                {keyItem.usage}
                              </p>
                              <p className="text-[10px] text-[#52525B]">{keyItem.cap}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="divide-y divide-zinc-900/[0.06]">
                        <div className="flex items-center justify-between px-3.5 py-2.5 text-xs">
                          <div>
                            <p className="font-mono text-[11px] font-medium text-[#18181B]">
                              evt_parse_completed
                            </p>
                            <p className="text-[11px] text-[#52525B]">
                              erp.acme.io/webhooks/structa
                            </p>
                          </div>
                          <span className="rounded-md bg-emerald-50 px-2 py-0.5 font-mono text-[10px] font-medium text-emerald-700">
                            200 OK
                          </span>
                        </div>
                        <div className="flex items-center justify-between px-3.5 py-2.5 text-xs">
                          <div>
                            <p className="font-mono text-[11px] font-medium text-[#18181B]">
                              evt_batch_finished
                            </p>
                            <p className="text-[11px] text-[#52525B]">
                              48 documents · 142 pages
                            </p>
                          </div>
                          <span className="rounded-md bg-emerald-50 px-2 py-0.5 font-mono text-[10px] font-medium text-emerald-700">
                            200 OK
                          </span>
                        </div>
                        <div className="flex items-center justify-between px-3.5 py-2.5 text-xs">
                          <div>
                            <p className="font-mono text-[11px] font-medium text-[#18181B]">
                              evt_retention_purged
                            </p>
                            <p className="text-[11px] text-[#52525B]">
                              {zeroRetention ? 'Purged in 0 ms' : 'Scheduled 24h TTL'}
                            </p>
                          </div>
                          <span className="rounded-md bg-blue-50 px-2 py-0.5 font-mono text-[10px] font-medium text-[#2563EB]">
                            Verified
                          </span>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Floating Dark Admin Config Pill overlapping bottom edge */}
              <div className="relative z-10 mx-auto -mt-7 w-[92%] rounded-xl border border-white/10 bg-[#18181B] px-4 py-3.5 text-center shadow-[0_18px_36px_-10px_rgba(24,24,27,0.45)]">
                <p className="font-mono text-[11.5px] sm:text-xs leading-relaxed break-all">
                  <span className="text-white">PATCH https://api.structa.dev/v1/admin/policy</span>
                  <span className="text-[#93C5FD]">
                    ?zero_retention={zeroRetention ? 'true' : 'false'}&amp;monthly_cap=25000
                  </span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
