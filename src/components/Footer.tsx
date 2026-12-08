import { ArrowRight } from 'lucide-react';
import { EditorialButton } from './MotionPrimitives';

interface FooterProps {
  onOpenAuthModal: (mode: 'signup' | 'signin') => void;
}

export function Footer({ onOpenAuthModal }: FooterProps) {
  return (
    <footer className="border-t border-zinc-900/[0.08] bg-[#F4F4F2]">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        {/* Sharp Final Editorial Conversion Block */}
        <div className="flex flex-col justify-between gap-8 border-b border-zinc-900/[0.08] py-16 sm:py-20 lg:flex-row lg:items-center">
          <div className="max-w-xl">
            <h2 className="text-2xl font-semibold tracking-[-0.03em] text-[#18181B] sm:text-3xl [text-wrap:balance]">
              Start extracting structured data in under five minutes.
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#52525B]">
              No credit card required · 100 free extractions monthly · Instant sandbox API key
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <EditorialButton
              variant="cobalt"
              onClick={() => onOpenAuthModal('signup')}
              className="px-6 py-3 text-sm"
            >
              <span>Get free API key</span>
              <ArrowRight className="h-4 w-4" />
            </EditorialButton>
            <a
              href="#code"
              className="inline-flex items-center justify-center rounded-full border border-zinc-900/[0.12] bg-white px-5 py-3 text-sm font-medium text-[#18181B] hover:bg-[#FBFBFA] transition-colors whitespace-nowrap shrink-0"
            >
              Read API docs
            </a>
          </div>
        </div>

        {/* Clean Multi-Column Links */}
        <div className="grid grid-cols-2 gap-10 py-14 md:grid-cols-5">
          <div className="col-span-2">
            <a
              href="#"
              className="inline-flex items-center gap-2 text-base font-semibold tracking-tight text-[#18181B]"
            >
              <span
                aria-hidden="true"
                className="flex h-6 w-6 items-center justify-center rounded-md bg-[#18181B] text-white"
              >
                <svg width="13" height="13" viewBox="0 0 16 16" fill="none">
                  <rect x="2.5" y="2.5" width="5" height="5" rx="1" fill="currentColor" />
                  <rect x="8.5" y="2.5" width="5" height="5" rx="1" fill="#2563EB" />
                  <rect x="2.5" y="8.5" width="11" height="5" rx="1" fill="currentColor" fillOpacity="0.85" />
                </svg>
              </span>
              <span>Structa</span>
            </a>
            <p className="mt-3 max-w-xs text-xs leading-relaxed text-[#52525B]">
              Structured document extraction API for engineering, finance, and operations teams.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-semibold text-[#18181B]">Product</h3>
            <ul className="mt-3.5 space-y-2.5 text-xs text-[#52525B]">
              <li>
                <a href="#use-cases" className="hover:text-[#18181B] transition-colors">
                  Use cases
                </a>
              </li>
              <li>
                <a href="#code" className="hover:text-[#18181B] transition-colors">
                  Code examples
                </a>
              </li>
              <li>
                <a href="#pricing" className="hover:text-[#18181B] transition-colors">
                  Pricing
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold text-[#18181B]">Workflows</h3>
            <ul className="mt-3.5 space-y-2.5 text-xs text-[#52525B]">
              <li>
                <a href="#use-cases" className="hover:text-[#18181B] transition-colors">
                  Engineering
                </a>
              </li>
              <li>
                <a href="#use-cases" className="hover:text-[#18181B] transition-colors">
                  Finance & AP
                </a>
              </li>
              <li>
                <a href="#code" className="hover:text-[#18181B] transition-colors">
                  SDKs &amp; Languages
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold text-[#18181B]">Company</h3>
            <ul className="mt-3.5 space-y-2.5 text-xs text-[#52525B]">
              <li>
                <a href="#pricing" className="hover:text-[#18181B] transition-colors">
                  Security & SOC 2
                </a>
              </li>
              <li>
                <a href="#pricing" className="hover:text-[#18181B] transition-colors">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#pricing" className="hover:text-[#18181B] transition-colors">
                  Terms of Service
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-4 border-t border-zinc-900/[0.08] py-7 text-xs text-[#52525B] sm:flex-row sm:items-center">
          <p>© 2026 Structa, Inc. All rights reserved.</p>
          <p>San Francisco · Built for deterministic document parsing</p>
        </div>
      </div>
    </footer>
  );
}
