import { useState } from 'react';

const CURL_PRESETS = [
  {
    id: 'total',
    label: 'Only total & due date',
    file: 'invoice_0418.pdf',
    prompt: 'get only the total amount and due date',
    latency: '162 ms',
    response: `{
  "status": "ok",
  "data": {
    "total_amount": "$1,248.00",
    "due_date": "2026-12-28"
  },
  "pages": 2,
  "confidence": 0.99
}`,
  },
  {
    id: 'items',
    label: 'Line items array',
    file: 'invoice_0418.pdf',
    prompt: 'extract vendor name and line items as an array',
    latency: '248 ms',
    response: `{
  "status": "ok",
  "data": {
    "vendor": "Northbridge Logistics LLC",
    "line_items": [
      { "item": "Freight Handling", "amount": 820.00 },
      { "item": "Fuel Surcharge", "amount": 330.00 }
    ]
  },
  "confidence": 0.98
}`,
  },
  {
    id: 'renewal',
    label: 'Contract notice window',
    file: 'horizon_msa.pdf',
    prompt: 'return auto-renewal status and notice days only',
    latency: '295 ms',
    response: `{
  "status": "ok",
  "data": {
    "auto_renews": true,
    "notice_window_days": 60,
    "section_ref": "§4.2"
  },
  "confidence": 0.97
}`,
  },
];

export function Hero({ onOpenAuthModal }) {
  const [presetIdx, setPresetIdx] = useState(0);
  const [copied, setCopied] = useState(false);
  const [videoModalOpen, setVideoModalOpen] = useState(false);
  const [activeChapter, setActiveChapter] = useState(0);

  const activePreset = CURL_PRESETS[presetIdx];

  const curlSnippet = `curl -X POST https://api.structa.dev/v1/parse \\
  -H "Authorization: Bearer st_live_98a7f2c1" \\
  -F "file=@./${activePreset.file}" \\
  -F 'prompt="${activePreset.prompt}"'`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(curlSnippet);
    } catch {
      // ignore clipboard errors in restricted frames
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };

  const chapters = [
    { time: '0:00', title: 'Upload any PDF, scan, or email', detail: 'POST /v1/parse accepts multipart files or presigned URLs up to 100 MB.' },
    { time: '0:24', title: 'Guide output with a single prompt', detail: 'Skip 50-field boilerplate—request exact keys, arrays, or derived totals.' },
    { time: '0:48', title: 'Connect Claude or Cursor via MCP', detail: 'Point your AI client at https://mcp.yourparser.dev/mcp for live tool calls.' },
  ];

  return (
    <section className="pt-14 pb-24 sm:pt-20 sm:pb-28">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        {/* Editorial Header */}
        <div className="max-w-4xl">
          <h1 className="text-[2.5rem] font-semibold leading-[1.06] tracking-[-0.03em] text-[#18181B] sm:text-[3.5rem] lg:text-[4.25rem] [text-wrap:balance]">
            API to turn any document into structured JSON.
          </h1>

          <p className="mt-6 max-w-[62ch] text-base leading-[1.65] text-[#52525B] sm:text-lg">
            Send PDFs, scans, invoices, or multi-page reports and get clean JSON back. Add a
            prompt to extract the exact fields your app or AI agent needs.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
            <button
              type="button"
              onClick={() => onOpenAuthModal('signup')}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#2563EB] px-6 py-3 text-sm font-medium text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.2),0_4px_14px_-2px_rgba(37,99,235,0.3)] transition-all duration-150 hover:bg-[#1D4ED8] active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FBFBFA]"
            >
              <span>Start parsing for free</span>
              <span aria-hidden="true">→</span>
            </button>

            <a
              href="#code"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-zinc-900/[0.12] bg-white px-5 py-3 text-sm font-medium text-[#18181B] shadow-[inset_0_1px_0_rgba(255,255,255,0.85),0_2px_6px_-2px_rgba(0,0,0,0.04)] transition-all duration-150 hover:border-zinc-900/[0.24] hover:bg-[#F8F8F7] active:scale-[0.98] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
            >
              <span>Integrate in code</span>
            </a>
          </div>

          <p className="mt-3.5 text-xs text-[#52525B]">
            100 free pages/month · No credit card required
          </p>
        </div>

        {/* Hero Visual Split: Explainer Video Slot + Live Interactive cURL & 200 OK JSON Preview */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
          {/* Left 5 cols: Hero Explainer <video> Container with Poster Fallback & Play Modal */}
          <div className="surface-card lg:col-span-5 flex flex-col justify-between overflow-hidden rounded-2xl p-5 sm:p-6">
            <div className="flex items-center justify-between border-b border-zinc-900/[0.06] pb-3 text-xs">
              <span className="font-medium text-[#18181B]">90-second product walkthrough</span>
              <span className="font-mono text-[11px] text-[#52525B]">API + MCP</span>
            </div>

            {/* Video Container / Poster Fallback */}
            <div className="relative my-4 flex-1 overflow-hidden rounded-xl border border-zinc-900/[0.08] bg-[#F8F8F7] min-h-[230px] flex flex-col justify-between p-4">
              {/* Native <video> slot (uses poster fallback when source is absent/offline) */}
              <video
                className="sr-only"
                preload="none"
                aria-label="Structa document parsing and MCP walkthrough video"
              />

              {/* Crisp vector poster diagram */}
              <div className="flex items-center justify-between gap-2 text-[11px] font-mono text-[#52525B]">
                <span>{activePreset.file}</span>
                <span className="text-[#2563EB]">POST /v1/parse</span>
              </div>

              <div className="my-3 grid grid-cols-[1fr_auto_1fr] items-center gap-2.5">
                <div className="rounded-lg border border-zinc-900/[0.08] bg-white p-2.5 shadow-2xs space-y-1.5">
                  <div className="h-1.5 w-12 rounded bg-zinc-300" />
                  <div className="h-1.5 w-full rounded bg-zinc-200" />
                  <div className="h-1.5 w-4/5 rounded bg-zinc-200" />
                  <div className="h-1.5 w-10 rounded bg-[#2563EB]/40" />
                </div>

                <svg width="24" height="16" viewBox="0 0 24 16" fill="none" aria-hidden="true">
                  <path
                    d="M2 8H20M20 8L14 3M20 8L14 13"
                    stroke="#2563EB"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>

                <div className="rounded-lg border border-zinc-900/[0.08] bg-white p-2.5 font-mono text-[10px] leading-relaxed text-[#18181B] shadow-2xs">
                  <div className="text-[#52525B]">{'{'}</div>
                  <div className="pl-2 text-[#2563EB]">"total": "$1,248"</div>
                  <div className="text-[#52525B]">{'}'}</div>
                </div>
              </div>

              {/* Centered Play Trigger */}
              <button
                type="button"
                onClick={() => setVideoModalOpen(true)}
                className="group mx-auto inline-flex items-center gap-2.5 rounded-full border border-zinc-900/[0.1] bg-white px-4 py-2 text-xs font-medium text-[#18181B] shadow-[0_6px_18px_-4px_rgba(0,0,0,0.08)] transition-all hover:border-[#2563EB]/40 hover:text-[#2563EB] active:scale-[0.98] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
              >
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#2563EB] text-white transition-transform group-hover:scale-105">
                  <svg width="10" height="10" viewBox="0 0 12 12" fill="currentColor" aria-hidden="true">
                    <path d="M3 2.2L10 6L3 9.8V2.2Z" />
                  </svg>
                </span>
                <span>Watch walkthrough (1:12)</span>
              </button>
            </div>

            <div className="flex items-center justify-between text-xs text-[#52525B]">
              <span>Covers REST API, prompts &amp; Claude MCP</span>
              <span className="font-mono text-[11px] tabular-nums">1080p</span>
            </div>
          </div>

          {/* Right 7 cols: Live Interactive POST /v1/parse cURL + 200 OK JSON Preview */}
          <div className="surface-card lg:col-span-7 flex flex-col justify-between overflow-hidden rounded-2xl">
            {/* Top Bar + Prompt Chips */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-900/[0.08] bg-[#F8F8F7] px-5 py-3.5">
              <div className="flex flex-wrap items-center gap-1.5">
                {CURL_PRESETS.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setPresetIdx(idx)}
                    className={`rounded-full px-3 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      presetIdx === idx
                        ? 'bg-[#2563EB] text-white'
                        : 'bg-white text-[#52525B] border border-zinc-900/[0.08] hover:text-[#18181B]'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-900/[0.1] bg-white px-2.5 py-1 text-xs font-medium text-[#18181B] transition-colors hover:bg-zinc-50 active:scale-[0.98] cursor-pointer"
              >
                {copied ? (
                  <>
                    <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                      <path
                        d="M3.5 8.5L6.5 11.5L12.5 4.5"
                        stroke="#059669"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <span className="text-emerald-700">Copied</span>
                  </>
                ) : (
                  <>
                    <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                      <rect x="5.5" y="5.5" width="8" height="8" rx="1.5" stroke="#52525B" strokeWidth="1.3" />
                      <path
                        d="M10.5 5.5V4C10.5 3.17157 9.82843 2.5 9 2.5H4C3.17157 2.5 2.5 3.17157 2.5 4V9C2.5 9.82843 3.17157 10.5 4 10.5H5.5"
                        stroke="#52525B"
                        strokeWidth="1.3"
                      />
                    </svg>
                    <span>Copy cURL</span>
                  </>
                )}
              </button>
            </div>

            {/* Request Block */}
            <div className="border-b border-zinc-900/[0.06] bg-white p-5 sm:px-6">
              <div className="mb-2 flex items-center justify-between text-[11px] font-mono text-[#52525B]">
                <span>REQUEST · POST /v1/parse</span>
                <span>multipart/form-data</span>
              </div>
              <pre className="overflow-x-auto rounded-xl border border-zinc-900/[0.07] bg-[#F8F8F7] p-4 font-mono text-[12px] leading-[1.65] text-[#18181B]">
                <code>{curlSnippet}</code>
              </pre>
            </div>

            {/* 200 OK JSON Response */}
            <div className="flex-1 bg-white p-5 sm:px-6">
              <div className="mb-2 flex items-center justify-between text-[11px] font-mono">
                <span className="text-emerald-700 font-medium">200 OK · application/json</span>
                <span className="tabular-nums text-[#52525B]">{activePreset.latency}</span>
              </div>
              <pre
                key={activePreset.id}
                className="panel-enter overflow-x-auto rounded-xl border border-zinc-900/[0.07] bg-[#F8F8F7] p-4 font-mono text-[12px] leading-[1.65] text-[#18181B]"
              >
                <code>{activePreset.response}</code>
              </pre>
            </div>
          </div>
        </div>
      </div>

      {/* Lightweight Explainer Video Modal */}
      {videoModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="walkthrough-title"
        >
          <div
            onClick={() => setVideoModalOpen(false)}
            className="fixed inset-0 bg-zinc-950/35 backdrop-blur-xs"
          />
          <div className="surface-card panel-enter relative z-10 w-full max-w-2xl overflow-hidden rounded-2xl">
            <div className="flex items-center justify-between border-b border-zinc-900/[0.08] bg-[#F8F8F7] px-5 py-3.5">
              <h2 id="walkthrough-title" className="text-sm font-semibold text-[#18181B]">
                Structa Product Walkthrough — API &amp; MCP
              </h2>
              <button
                type="button"
                onClick={() => setVideoModalOpen(false)}
                aria-label="Close walkthrough"
                className="rounded-lg p-1.5 text-[#52525B] hover:bg-zinc-900/[0.05] hover:text-[#18181B] cursor-pointer"
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path
                    d="M4 4L12 12M12 4L4 12"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                  />
                </svg>
              </button>
            </div>

            <div className="p-6 space-y-5 bg-white">
              {/* Interactive HTML5 video stage with interactive chapter preview */}
              <div className="rounded-xl border border-zinc-900/[0.08] bg-[#F8F8F7] p-6">
                <div className="flex items-center justify-between text-xs font-mono text-[#52525B]">
                  <span>Chapter {activeChapter + 1} of {chapters.length}</span>
                  <span>{chapters[activeChapter].time}</span>
                </div>
                <h3 className="mt-3 text-lg font-semibold text-[#18181B]">
                  {chapters[activeChapter].title}
                </h3>
                <p className="mt-1.5 text-sm text-[#52525B]">
                  {chapters[activeChapter].detail}
                </p>

                <div className="mt-5 rounded-lg border border-zinc-900/[0.08] bg-white p-4 font-mono text-xs text-[#18181B]">
                  {activeChapter === 0 && (
                    <code>POST /v1/parse · file=@invoice.pdf (2 pages) → layout parsed in 94ms</code>
                  )}
                  {activeChapter === 1 && (
                    <code>prompt="get only the total amount" → {`{ "total_amount": "$1,248.00" }`}</code>
                  )}
                  {activeChapter === 2 && (
                    <code>mcp_server: "https://mcp.yourparser.dev/mcp" → tool: parse_document()</code>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                {chapters.map((ch, idx) => (
                  <button
                    key={ch.time}
                    type="button"
                    onClick={() => setActiveChapter(idx)}
                    className={`rounded-xl border p-3 text-left transition-colors cursor-pointer ${
                      activeChapter === idx
                        ? 'border-[#2563EB] bg-blue-50/40'
                        : 'border-zinc-900/[0.08] bg-[#FBFBFA] hover:bg-[#F8F8F7]'
                    }`}
                  >
                    <span className="font-mono text-[11px] text-[#2563EB]">{ch.time}</span>
                    <p className="mt-1 text-xs font-medium text-[#18181B]">{ch.title}</p>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
