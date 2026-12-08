import { useEffect, useState } from 'react';
import { Check, Copy, Download, Printer, X } from 'lucide-react';
import { CERTIFICATIONS, EDUCATION, EXPERIENCE, PROFILE, PROJECTS } from '@/src/data/portfolio';

export function ResumeModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  const plainTextResume = [
    `${PROFILE.name.toUpperCase()}`,
    `CLOUD ENGINEER | GCP ARCHITECT | MULTI-CLOUD INFRASTRUCTURE`,
    `${PROFILE.phone} • ${PROFILE.email} • ${PROFILE.location}`,
    `${PROFILE.linkedinUrl} • ${PROFILE.githubUrl}`,
    '',
    'PROFESSIONAL SUMMARY',
    PROFILE.bio,
    '',
    'TECHNICAL SKILLS',
    ...PROFILE.skillMatrix.map((s) => `${s.group}: ${s.items.join(', ')}`),
    '',
    'CERTIFICATIONS',
    ...CERTIFICATIONS.map((c) => `${c.title} (${c.validity})`),
    '',
    'PROFESSIONAL EXPERIENCE',
    ...EXPERIENCE.flatMap((e) => [
      `${e.role} | ${e.organization} — ${e.location} (${e.period})`,
      ...e.highlights.map((h) => `• ${h}`),
      '',
    ]),
    'KEY PROJECTS',
    ...PROJECTS.map((p) => `${p.title} | ${p.stack.join(', ')}\n• ${p.summary}\n• ${p.repoUrl}`),
    '',
    'EDUCATION',
    ...EDUCATION.map((edu) => `${edu.credential} | ${edu.institution} — ${edu.location}`),
  ].join('\n');

  const handleCopyPlain = async () => {
    try {
      await navigator.clipboard.writeText(plainTextResume);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="print-only-sheet relative flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-xl border border-[#232936] bg-[#0E1219] text-slate-100 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="no-print flex flex-wrap items-center justify-between gap-3 border-b border-[#1E2430] bg-[#11141B] px-6 py-4">
          <div>
            <h2 id="resume-modal-title" className="font-display text-base font-semibold text-slate-100">
              Curriculum Vitae — {PROFILE.name}
            </h2>
            <p className="font-mono text-xs text-slate-400">
              Polished ATS resume · Download original PDF or print updated copy
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <a
              href={PROFILE.resumePdfUrl}
              download="Iremide_Isaac_Oloye_Cloud_Engineer_Resume.pdf"
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-[#232936] bg-[#0B0E14] px-3 py-1.5 font-mono text-xs text-slate-200 whitespace-nowrap shrink-0 transition-colors hover:border-sky-500/50 hover:text-sky-300"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Original PDF</span>
            </a>

            <button
              type="button"
              onClick={handleCopyPlain}
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-[#232936] bg-[#0B0E14] px-3 py-1.5 font-mono text-xs text-slate-200 whitespace-nowrap shrink-0 transition-colors hover:border-slate-500"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                  <span className="text-emerald-400">Copied Text</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Copy Text</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg bg-sky-500 px-3.5 py-1.5 text-xs font-semibold text-slate-950 whitespace-nowrap shrink-0 transition-colors hover:bg-sky-400"
            >
              <Printer className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Print / Save PDF</span>
            </button>

            <button
              type="button"
              aria-label="Close Resume modal"
              onClick={onClose}
              className="inline-flex min-h-[36px] min-w-[36px] items-center justify-center rounded-lg border border-[#232936] bg-[#0B0E14] text-slate-300 hover:border-slate-500 hover:text-white"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="overflow-y-auto p-6 sm:p-8 space-y-6 text-sm">
          <div className="border-b border-[#1E2430] pb-4 print:border-slate-300">
            <h3 className="font-display text-2xl font-bold text-slate-50 print:text-slate-900">
              {PROFILE.name}
            </h3>
            <div className="mt-1 text-sm font-medium text-sky-400 print:text-slate-700">
              {PROFILE.role}
            </div>
            <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-slate-400 print:text-slate-600">
              <span>{PROFILE.phone}</span>
              <span aria-hidden="true">·</span>
              <span>{PROFILE.email}</span>
              <span aria-hidden="true">·</span>
              <span>{PROFILE.location}</span>
              <span aria-hidden="true">·</span>
              <span>{PROFILE.githubUrl}</span>
            </div>
          </div>

          <div>
            <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-400 print:text-slate-600">
              Professional Summary
            </h4>
            <p className="mt-2 leading-relaxed text-slate-300 print:text-slate-800">{PROFILE.bio}</p>
          </div>

          <div>
            <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-400 print:text-slate-600">
              Certifications
            </h4>
            <div className="mt-2 space-y-1.5 text-xs">
              {CERTIFICATIONS.map((c) => (
                <div
                  key={c.id}
                  className="flex flex-wrap items-baseline justify-between gap-2 text-slate-300 print:text-slate-800"
                >
                  <span className="font-medium text-slate-100 print:text-slate-900">{c.title}</span>
                  <span className="font-mono text-slate-400 print:text-slate-600">{c.validity}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-400 print:text-slate-600">
              Professional Experience
            </h4>
            <div className="mt-3 space-y-4">
              {EXPERIENCE.map((exp) => (
                <div key={exp.id}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <span className="font-semibold text-slate-100 print:text-slate-900">
                      {exp.role} | {exp.organization} — {exp.location}
                    </span>
                    <span className="font-mono text-xs text-slate-400 print:text-slate-600">
                      {exp.period}
                    </span>
                  </div>
                  <ul className="mt-1.5 space-y-1 text-xs leading-relaxed text-slate-300 print:text-slate-700">
                    {exp.highlights.map((h) => (
                      <li key={h}>• {h}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-400 print:text-slate-600">
              Key Projects
            </h4>
            <div className="mt-3 space-y-3">
              {PROJECTS.map((p) => (
                <div key={p.id}>
                  <div className="font-semibold text-slate-100 print:text-slate-900">
                    {p.title}{' '}
                    <span className="font-mono text-xs font-normal text-slate-400 print:text-slate-600">
                      | {p.stack.join(', ')}
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs text-slate-300 print:text-slate-700">{p.summary}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <div>
              <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-400 print:text-slate-600">
                Technical Skills
              </h4>
              <div className="mt-2 space-y-1.5">
                {PROFILE.skillMatrix.map((group) => (
                  <div key={group.group} className="text-xs text-slate-300 print:text-slate-800">
                    <span className="font-semibold text-slate-100 print:text-slate-900">
                      {group.group}:{' '}
                    </span>
                    <span>{group.items.join(', ')}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-400 print:text-slate-600">
                Education
              </h4>
              <div className="mt-2 space-y-2">
                {EDUCATION.map((edu) => (
                  <div key={edu.id} className="text-xs text-slate-300 print:text-slate-800">
                    <div className="font-semibold text-slate-100 print:text-slate-900">
                      {edu.credential}
                    </div>
                    <div className="text-slate-400 print:text-slate-600">
                      {edu.institution} — {edu.location}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
