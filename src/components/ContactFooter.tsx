import { useState } from 'react';
import { Check, Copy, ExternalLink, FileText, Mail, Phone, Send, Terminal } from 'lucide-react';
import { PROFILE } from '@/src/data/portfolio';

export function ContactFooter({
  onLaunchCli,
  onOpenResume,
}: {
  onLaunchCli: () => void;
  onOpenResume: () => void;
}) {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [message, setMessage] = useState('');
  const [feedback, setFeedback] = useState<string | null>(null);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleSendInquiry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!senderName.trim() || !senderEmail.trim() || !message.trim()) {
      setFeedback('Please fill in your name, email, and project or role details.');
      return;
    }

    const subject = encodeURIComponent(`Portfolio Inquiry from ${senderName.trim()}`);
    const body = encodeURIComponent(
      `Name: ${senderName.trim()}\nEmail: ${senderEmail.trim()}\n\n${message.trim()}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setFeedback('Opened your default email client with the pre-filled inquiry.');
  };

  return (
    <footer id="contact" className="no-print border-t border-[#1E2430] bg-[#090B0E]">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-6">
            <div className="font-mono text-xs text-sky-400">Contact &amp; Engineering Links</div>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-50 sm:text-3xl">
              Let&apos;s build resilient multi-cloud infrastructure.
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-400">
              {PROFILE.availability}. Reach out directly via email, phone, or the inquiry form.
            </p>

            <div className="mt-6 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-[#232936] bg-[#11141B] px-4 py-3">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center gap-2.5 font-mono text-sm text-slate-100 hover:text-sky-300 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400"
                >
                  <Mail className="h-4 w-4 text-sky-400 shrink-0" aria-hidden="true" />
                  <span>{PROFILE.email}</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex min-h-[34px] items-center gap-1.5 rounded border border-[#232936] bg-[#0B0E14] px-3 py-1 font-mono text-xs text-slate-300 whitespace-nowrap shrink-0 transition-colors hover:border-slate-500 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                      <span className="text-emerald-400">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <div className="flex items-center justify-between gap-3 rounded-lg border border-[#232936] bg-[#11141B] px-4 py-3">
                <a
                  href={`tel:${PROFILE.phone.replace(/[^+\d]/g, '')}`}
                  className="inline-flex items-center gap-2.5 font-mono text-sm text-slate-200 hover:text-sky-300 transition-colors"
                >
                  <Phone className="h-4 w-4 text-emerald-400 shrink-0" aria-hidden="true" />
                  <span>{PROFILE.phone}</span>
                </a>
                <span className="font-mono text-xs text-slate-400">{PROFILE.location}</span>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-between gap-2 rounded-lg border border-[#232936] bg-[#11141B] px-4 py-2.5 text-sm font-medium text-slate-200 transition-colors hover:border-slate-500 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400"
                >
                  <span>GitHub (@{PROFILE.githubHandle})</span>
                  <ExternalLink className="h-4 w-4 text-slate-400 shrink-0" aria-hidden="true" />
                </a>

                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-between gap-2 rounded-lg border border-[#232936] bg-[#11141B] px-4 py-2.5 text-sm font-medium text-slate-200 transition-colors hover:border-slate-500 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400"
                >
                  <span>LinkedIn</span>
                  <ExternalLink className="h-4 w-4 text-slate-400 shrink-0" aria-hidden="true" />
                </a>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={onOpenResume}
                  className="inline-flex min-h-[44px] items-center justify-between gap-2 rounded-lg border border-[#232936] bg-[#11141B] px-4 py-2.5 text-sm font-medium text-slate-200 transition-colors hover:border-slate-500 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400"
                >
                  <span>Resume / CV</span>
                  <FileText className="h-4 w-4 text-sky-400 shrink-0" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={onLaunchCli}
                  className="inline-flex min-h-[44px] items-center justify-between gap-2 rounded-lg border border-[#232936] bg-[#11141B] px-4 py-2.5 text-sm font-medium text-slate-200 transition-colors hover:border-slate-500 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400"
                >
                  <span>Interactive CLI</span>
                  <Terminal className="h-4 w-4 text-emerald-400 shrink-0" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          <form
            onSubmit={handleSendInquiry}
            className="rounded-xl border border-[#232936] bg-[#11141B] p-6 lg:col-span-6"
          >
            <h3 className="font-display text-lg font-semibold text-slate-100">
              Send a Direct Inquiry
            </h3>
            <p className="mt-1 text-xs text-slate-400">
              Composes an email directly to {PROFILE.email}.
            </p>

            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="contact-name" className="block text-xs font-medium text-slate-300">
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                  placeholder="Alex Rivera"
                  className="mt-1.5 w-full rounded-lg border border-[#232936] bg-[#0B0E14] px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-600 focus:border-sky-500 focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="contact-email" className="block text-xs font-medium text-slate-300">
                  Email Address
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={senderEmail}
                  onChange={(e) => setSenderEmail(e.target.value)}
                  placeholder="alex@company.com"
                  className="mt-1.5 w-full rounded-lg border border-[#232936] bg-[#0B0E14] px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-600 focus:border-sky-500 focus:outline-none"
                />
              </div>
            </div>

            <div className="mt-4">
              <label htmlFor="contact-message" className="block text-xs font-medium text-slate-300">
                Role or Architecture Brief
              </label>
              <textarea
                id="contact-message"
                required
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share details on the cloud role, infrastructure scope, or engineering collaboration..."
                className="mt-1.5 w-full rounded-lg border border-[#232936] bg-[#0B0E14] px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-600 focus:border-sky-500 focus:outline-none"
              />
            </div>

            {feedback && (
              <p className="mt-3 text-xs text-sky-400" role="status">
                {feedback}
              </p>
            )}

            <button
              type="submit"
              className="mt-4 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-sky-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-sky-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400 sm:w-auto"
            >
              <Send className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Compose Email</span>
            </button>
          </form>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-2 border-t border-[#1E2430] pt-6 text-xs text-slate-500 sm:flex-row sm:items-center">
          <div>© 2026 {PROFILE.name}. All rights reserved.</div>
          <div className="font-mono">
            {PROFILE.certification}
          </div>
        </div>
      </div>
    </footer>
  );
}
