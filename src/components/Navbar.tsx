import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { EASE_EDITORIAL, EditorialButton } from './MotionPrimitives';

interface NavbarProps {
  onOpenAuthModal: (mode: 'signup' | 'signin') => void;
}

const NAV_LINKS = [
  { label: 'Use cases', href: '#use-cases' },
  { label: 'Code', href: '#code' },
  { label: 'Pricing', href: '#pricing' },
];

export function Navbar({ onOpenAuthModal }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-[#FBFBFA]/80 border-b border-zinc-900/[0.08]">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-6 lg:px-8">
        {/* Brand */}
        <a
          href="#"
          className="inline-flex items-center gap-2.5 text-base font-semibold tracking-tight text-[#18181B] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] rounded-lg px-1 py-0.5"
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

        {/* Desktop Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-8 text-sm font-medium text-[#52525B]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="py-1 transition-colors hover:text-[#18181B] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] rounded"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* High-contrast pill CTA */}
        <div className="hidden md:flex items-center shrink-0">
          <EditorialButton
            variant="ink"
            onClick={() => onOpenAuthModal('signup')}
            className="px-4 py-2 text-xs font-medium"
          >
            Get API key
          </EditorialButton>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="md:hidden inline-flex h-11 w-11 items-center justify-center rounded-xl border border-zinc-900/[0.08] bg-white text-[#18181B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] cursor-pointer"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease: EASE_EDITORIAL }}
            className="md:hidden border-t border-zinc-900/[0.08] bg-[#FBFBFA] px-6 pb-6 pt-3"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex h-11 items-center rounded-xl px-3 text-sm font-medium text-[#52525B] hover:bg-zinc-900/[0.04] hover:text-[#18181B]"
                >
                  {link.label}
                </a>
              ))}
            </nav>
            <div className="mt-4 border-t border-zinc-900/[0.06] pt-4">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenAuthModal('signup');
                }}
                className="flex h-11 w-full items-center justify-center rounded-full bg-[#18181B] text-sm font-medium text-white cursor-pointer"
              >
                Get API key
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
