import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, Copy, Key, X } from 'lucide-react';
import { EASE_EDITORIAL } from './MotionPrimitives';

interface ApiKeyModalProps {
  open: boolean;
  mode: 'signup' | 'signin';
  planName?: string;
  onClose: () => void;
}

export function ApiKeyModal({ open, mode, planName, onClose }: ApiKeyModalProps) {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [generatedKey, setGeneratedKey] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setError('Enter a valid work or developer email.');
      return;
    }
    setError('');
    const suffix = Math.random().toString(16).slice(2, 10);
    setGeneratedKey(`st_live_${suffix}94c2`);
  };

  const handleCopy = async () => {
    if (!generatedKey) return;
    try {
      await navigator.clipboard.writeText(generatedKey);
    } catch {
      // ignore
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };

  const handleResetClose = () => {
    setGeneratedKey(null);
    setEmail('');
    setError('');
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="auth-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleResetClose}
            className="fixed inset-0 bg-zinc-950/25 backdrop-blur-xs"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 10 }}
            transition={{ duration: 0.22, ease: EASE_EDITORIAL }}
            className="surface-card relative z-10 w-full max-w-md rounded-2xl p-6 sm:p-8"
          >
            <button
              type="button"
              onClick={handleResetClose}
              aria-label="Close modal"
              className="absolute right-4 top-4 rounded-lg p-1.5 text-[#52525B] hover:bg-zinc-900/[0.05] hover:text-[#18181B] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            {!generatedKey ? (
              <>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-zinc-900/[0.08] bg-[#F8F8F7] text-[#2563EB]">
                  <Key className="h-5 w-5" />
                </div>
                <h2
                  id="auth-modal-title"
                  className="mt-4 text-xl font-semibold tracking-tight text-[#18181B]"
                >
                  {mode === 'signin'
                    ? 'Sign in to Structa'
                    : planName
                    ? `Start with ${planName}`
                    : 'Get your free API key'}
                </h2>
                <p className="mt-1.5 text-sm text-[#52525B]">
                  {mode === 'signin'
                    ? 'Enter your email to receive a one-time console sign-in link.'
                    : 'Includes 100 free extractions per month. No credit card required.'}
                </p>

                <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
                  <div>
                    <label
                      htmlFor="developer-email"
                      className="block text-xs font-medium text-[#18181B]"
                    >
                      Work email
                    </label>
                    <input
                      id="developer-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@company.com"
                      autoFocus
                      className="mt-1.5 w-full rounded-xl border border-zinc-900/[0.12] bg-[#FBFBFA] px-3.5 py-2.5 text-sm text-[#18181B] placeholder:text-zinc-400 focus:border-[#2563EB] focus:bg-white focus:outline-none"
                    />
                    {error && <p className="mt-1.5 text-xs text-rose-600">{error}</p>}
                  </div>

                  <button
                    type="submit"
                    className="w-full rounded-full bg-[#2563EB] py-2.5 text-sm font-medium text-white shadow-[0_4px_14px_-2px_rgba(37,99,235,0.3)] hover:bg-[#1D4ED8] active:scale-[0.98] transition-all cursor-pointer"
                  >
                    {mode === 'signin' ? 'Send sign-in link' : 'Generate sandbox API key'}
                  </button>
                </form>
              </>
            ) : (
              <div>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-emerald-600/20 bg-emerald-50 text-emerald-700">
                  <Check className="h-5 w-5" />
                </div>
                <h2
                  id="auth-modal-title"
                  className="mt-4 text-xl font-semibold tracking-tight text-[#18181B]"
                >
                  Your sandbox API key is ready
                </h2>
                <p className="mt-1.5 text-sm text-[#52525B]">
                  Provisioned for {email}. Add this key to your Authorization header:
                </p>

                <div className="mt-5 flex items-center justify-between gap-2 rounded-xl border border-zinc-900/[0.1] bg-[#F8F8F7] px-3.5 py-3">
                  <code className="font-mono text-xs text-[#18181B] truncate">{generatedKey}</code>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center gap-1 rounded-lg border border-zinc-900/[0.1] bg-white px-2.5 py-1 text-xs font-medium text-[#18181B] hover:bg-zinc-50 shrink-0 cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-600" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5 text-[#52525B]" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleResetClose}
                  className="mt-5 w-full rounded-full border border-zinc-900/[0.12] bg-white py-2.5 text-sm font-medium text-[#18181B] hover:bg-[#F8F8F7] cursor-pointer"
                >
                  Done
                </button>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
