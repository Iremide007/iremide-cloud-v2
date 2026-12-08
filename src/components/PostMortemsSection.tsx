import { useState } from 'react';
import { AlertTriangle, Check, ChevronDown, Copy } from 'lucide-react';
import { POST_MORTEMS, type PostMortemItem } from '@/src/data/portfolio';

function PostMortemCard({ item }: { item: PostMortemItem }) {
  const [expanded, setExpanded] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopyDiff = async () => {
    try {
      await navigator.clipboard.writeText(item.diffSnippet);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <article className="rounded-xl border border-[#232936] bg-[#11141B] transition-colors">
      <button
        type="button"
        aria-expanded={expanded}
        onClick={() => setExpanded((prev) => !prev)}
        className="flex w-full items-start justify-between gap-4 rounded-xl p-6 text-left sm:p-7 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-sky-400"
      >
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-slate-400">
            <span className="inline-flex items-center gap-1.5 text-amber-400">
              <AlertTriangle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{item.incidentCode}</span>
            </span>
            <span className="text-slate-600" aria-hidden="true">·</span>
            <span>{item.severity}</span>
            <span className="text-slate-600" aria-hidden="true">·</span>
            <span className="tabular-nums">{item.date}</span>
            <span className="text-slate-600" aria-hidden="true">·</span>
            <span>{item.duration}</span>
          </div>

          <h3 className="mt-2 font-display text-lg font-semibold tracking-tight text-slate-50 sm:text-xl">
            {item.title}
          </h3>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-400">
            {item.impactSummary}
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-xs tabular-nums">
            <div>
              <span className="text-slate-500">{item.beforeMetric.label}: </span>
              <span className="text-rose-400">{item.beforeMetric.value}</span>
            </div>
            <div>
              <span className="text-slate-500">{item.afterMetric.label}: </span>
              <span className="font-semibold text-emerald-400">{item.afterMetric.value}</span>
            </div>
            <div className="text-sky-400">{item.deltaLabel}</div>
          </div>
        </div>

        <span
          className="mt-1 inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#232936] bg-[#0B0E14] text-slate-300 shrink-0"
          aria-hidden="true"
        >
          <ChevronDown
            className={`h-4 w-4 transition-transform duration-200 ${expanded ? 'rotate-180' : ''}`}
          />
        </span>
      </button>

      {expanded && (
        <div className="border-t border-[#1E2430] px-6 py-6 sm:px-7">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <div>
              <h4 className="font-mono text-xs font-semibold text-slate-300">Challenge &amp; Cause</h4>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">{item.rootCause}</p>

              <h4 className="mt-5 font-mono text-xs font-semibold text-slate-300">
                Engineering Resolution
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">{item.resolution}</p>

              <h4 className="mt-5 font-mono text-xs font-semibold text-slate-300">
                Follow-Up Safeguards
              </h4>
              <ul className="mt-2 space-y-2 text-sm text-slate-300">
                {item.actionItems.map((action) => (
                  <li key={action} className="flex items-start gap-2.5">
                    <span className="font-mono text-xs text-emerald-400 pt-0.5 shrink-0" aria-hidden="true">
                      ✓
                    </span>
                    <span>{action}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="self-start overflow-hidden rounded-lg border border-[#232936] bg-[#0B0E14]">
              <div className="flex items-center justify-between gap-4 border-b border-[#1E2430] bg-[#0E1219] px-4 py-2.5">
                <span className="font-mono text-xs text-slate-300 truncate">{item.diffFilename}</span>
                <button
                  type="button"
                  onClick={handleCopyDiff}
                  className="inline-flex min-h-[30px] items-center gap-1.5 rounded border border-[#232936] bg-[#141821] px-2.5 py-1 font-mono text-[11px] text-slate-300 whitespace-nowrap shrink-0 transition-colors hover:border-slate-500 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400"
                >
                  {copied ? (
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
              <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-slate-200">
                <code>{item.diffSnippet}</code>
              </pre>
            </div>
          </div>
        </div>
      )}
    </article>
  );
}

export function PostMortemsSection() {
  return (
    <section id="post-mortems" className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-4 border-b border-[#1E2430] pb-6 sm:flex-row sm:items-end">
        <div>
          <h2 className="font-display text-2xl font-bold tracking-tight text-slate-50 sm:text-3xl">
            Architecture Case Studies &amp; Reviews
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-slate-400">
            Practical engineering write-ups covering cross-cloud VPC drift elimination and automated GCP storage cost audits.
          </p>
        </div>
        <div className="font-mono text-xs text-slate-400 whitespace-nowrap shrink-0">
          {POST_MORTEMS.length} Engineering Reviews
        </div>
      </div>

      <div className="mt-8 space-y-6">
        {POST_MORTEMS.map((item) => (
          <PostMortemCard key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
}
