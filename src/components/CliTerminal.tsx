import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, Terminal } from 'lucide-react';
import {
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCE,
  POST_MORTEMS,
  PROFILE,
  PROJECTS,
} from '@/src/data/portfolio';

interface CliLine {
  text: string;
  tone?: 'accent' | 'success' | 'warn' | 'muted' | 'default';
  href?: string;
}

interface CliEntry {
  id: number;
  command?: string;
  lines: CliLine[];
}

const COMMANDS = [
  'help',
  'whoami',
  'experience',
  'certs',
  'projects',
  'education',
  'stack',
  'contact',
  'resume',
  'clear',
  'exit',
] as const;

const WELCOME_ENTRY: CliEntry = {
  id: 0,
  lines: [
    {
      text: `Connected to ${PROFILE.region} (${PROFILE.runtime}) — ${PROFILE.name} Interactive Shell`,
      tone: 'accent',
    },
    {
      text: "Type 'help' to list available commands, or click any quick command below.",
      tone: 'muted',
    },
  ],
};

export function CliTerminal({
  onExit,
  onOpenResume,
}: {
  onExit: () => void;
  onOpenResume: () => void;
}) {
  const [entries, setEntries] = useState<CliEntry[]>([WELCOME_ENTRY]);
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);

  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const nextIdRef = useRef(1);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [entries]);

  const runCommand = (raw: string) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;

    setHistory((prev) => [cmd, ...prev]);
    setHistoryIndex(-1);

    if (cmd === 'clear') {
      setEntries([]);
      setInput('');
      return;
    }

    if (cmd === 'exit') {
      setInput('');
      onExit();
      return;
    }

    if (cmd === 'resume') {
      onOpenResume();
      const id = nextIdRef.current++;
      setEntries((prev) => [
        ...prev,
        {
          id,
          command: raw.trim(),
          lines: [{ text: 'Opened Resume / CV view (includes PDF download & print).', tone: 'success' }],
        },
      ]);
      setInput('');
      return;
    }

    let lines: CliLine[] = [];

    switch (cmd) {
      case 'help':
        lines = [
          { text: 'Available commands:', tone: 'accent' },
          { text: '  whoami       Engineer identity, location, and certifications summary' },
          { text: '  experience   Professional experience timeline' },
          { text: '  certs        All 5 active GCP & OCI cloud certifications' },
          { text: '  projects     Key multi-cloud, FinOps & mobile projects' },
          { text: '  education    Academic credentials & cloud training' },
          { text: '  stack        Cloud platforms, networking, IaC, and OS tooling' },
          { text: '  contact      Direct email, phone, GitHub, and LinkedIn' },
          { text: '  resume       Open Resume / CV modal + PDF download' },
          { text: '  clear        Clear terminal output buffer' },
          { text: '  exit         Return to GUI View' },
        ];
        break;

      case 'whoami':
        lines = [
          { text: PROFILE.name, tone: 'success' },
          { text: `Role:          ${PROFILE.role}` },
          { text: `Location:      ${PROFILE.location}` },
          { text: `Runtime:       ${PROFILE.runtime}` },
          { text: `Certifications:${PROFILE.certification}` },
          { text: '', tone: 'muted' },
          { text: PROFILE.bio, tone: 'muted' },
        ];
        break;

      case 'experience':
        lines = [
          { text: 'Professional Experience:', tone: 'accent' },
          ...EXPERIENCE.flatMap((exp) => [
            {
              text: `  ${exp.role} | ${exp.organization} — ${exp.location} (${exp.period})`,
              tone: 'success' as const,
            },
            ...exp.highlights.map((h) => ({ text: `    · ${h}`, tone: 'muted' as const })),
          ]),
        ];
        break;

      case 'certs':
        lines = [
          { text: 'Active Cloud Certifications (5):', tone: 'accent' },
          ...CERTIFICATIONS.map((c) => ({
            text: `  [VERIFIED] ${c.title} (${c.validity})`,
            tone: 'success' as const,
          })),
        ];
        break;

      case 'education':
        lines = [
          { text: 'Education:', tone: 'accent' },
          ...EDUCATION.map((edu) => ({
            text: `  · ${edu.credential} — ${edu.institution} (${edu.location})`,
          })),
        ];
        break;

      case 'projects':
        lines = [
          { text: 'Key Projects & Engineering Reviews:', tone: 'accent' },
          ...PROJECTS.flatMap((p) => [
            { text: `  [${p.index}] ${p.title}`, tone: 'success' as const },
            { text: `      Pattern: ${p.architecture.pattern}` },
            {
              text: `      Stack:   ${p.stack.join(' · ')}`,
              tone: 'muted' as const,
            },
            { text: `      Repo:    ${p.repoUrl}`, href: p.repoUrl },
          ]),
          { text: '  Architecture Reviews:', tone: 'warn' },
          ...POST_MORTEMS.map((pm) => ({
            text: `    · ${pm.incidentCode}: ${pm.title} (${pm.deltaLabel})`,
          })),
        ];
        break;

      case 'stack':
        lines = [
          { text: 'Technical Skills:', tone: 'accent' },
          ...PROFILE.skillMatrix.map((group) => ({
            text: `  ${group.group.padEnd(28, ' ')} ${group.items.join(' · ')}`,
          })),
        ];
        break;

      case 'contact':
        lines = [
          { text: 'Direct Endpoints:', tone: 'accent' },
          { text: `  Email:    ${PROFILE.email}`, tone: 'success', href: `mailto:${PROFILE.email}` },
          { text: `  Phone:    ${PROFILE.phone}` },
          { text: `  GitHub:   ${PROFILE.githubUrl}`, href: PROFILE.githubUrl },
          { text: `  LinkedIn: ${PROFILE.linkedinUrl}`, href: PROFILE.linkedinUrl },
          { text: `  Site:     ${PROFILE.portfolioSiteUrl}`, href: PROFILE.portfolioSiteUrl },
        ];
        break;

      default:
        lines = [
          {
            text: `zsh: command not found: ${cmd}. Type 'help' to see supported commands.`,
            tone: 'warn',
          },
        ];
    }

    const id = nextIdRef.current++;
    setEntries((prev) => [...prev, { id, command: raw.trim(), lines }]);
    setInput('');
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Tab') {
      e.preventDefault();
      const partial = input.trim().toLowerCase();
      if (!partial) return;
      const match = COMMANDS.find((c) => c.startsWith(partial));
      if (match) setInput(match);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (history.length === 0) return;
      const nextIndex = Math.min(historyIndex + 1, history.length - 1);
      setHistoryIndex(nextIndex);
      setInput(history[nextIndex]);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIndex <= 0) {
        setHistoryIndex(-1);
        setInput('');
      } else {
        const nextIndex = historyIndex - 1;
        setHistoryIndex(nextIndex);
        setInput(history[nextIndex]);
      }
    }
  };

  return (
    <section
      aria-label="Interactive CLI Terminal Mode"
      className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12"
    >
      <div className="mb-4 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2.5">
          <Terminal className="h-4 w-4 text-emerald-400" aria-hidden="true" />
          <h1 className="font-display text-lg font-semibold text-slate-100">
            Interactive CLI Terminal
          </h1>
          <span className="font-mono text-xs text-slate-400">· {PROFILE.region}</span>
        </div>

        <button
          type="button"
          onClick={onExit}
          className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-[#232936] bg-[#11141B] px-3.5 py-1.5 text-xs font-medium text-slate-200 whitespace-nowrap shrink-0 transition-colors hover:border-slate-500 hover:bg-[#171B24] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Return to GUI View</span>
        </button>
      </div>

      <div
        className="overflow-hidden rounded-xl border border-[#232936] bg-[#0B0E14]"
        onClick={() => inputRef.current?.focus()}
      >
        <div className="flex items-center justify-between border-b border-[#1E2430] bg-[#11141B] px-4 py-2.5">
          <div className="font-mono text-xs text-slate-300">iremide@cloud-shell:~</div>
          <div className="font-mono text-[11px] text-slate-400">
            bash · Tab autocomplete · ↑/↓ history
          </div>
        </div>

        <div
          ref={scrollRef}
          className="h-[440px] overflow-y-auto p-4 font-mono text-xs leading-relaxed sm:p-5 sm:text-[13px]"
        >
          {entries.map((entry) => (
            <div key={entry.id} className="mb-4 last:mb-0">
              {entry.command && (
                <div className="flex items-center gap-2 text-slate-100">
                  <span className="text-emerald-400 shrink-0">iremide@cloud-shell:~$</span>
                  <span>{entry.command}</span>
                </div>
              )}
              <div className={entry.command ? 'mt-1.5 space-y-0.5' : 'space-y-0.5'}>
                {entry.lines.map((line, i) => {
                  const toneClass =
                    line.tone === 'accent'
                      ? 'text-sky-400 font-medium'
                      : line.tone === 'success'
                        ? 'text-emerald-400'
                        : line.tone === 'warn'
                          ? 'text-amber-400'
                          : line.tone === 'muted'
                            ? 'text-slate-400'
                            : 'text-slate-200';

                  return line.href ? (
                    <div key={i} className={toneClass}>
                      <a
                        href={line.href}
                        target={line.href.startsWith('http') ? '_blank' : undefined}
                        rel={line.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                        className="underline decoration-slate-600 underline-offset-4 hover:text-sky-300"
                      >
                        {line.text}
                      </a>
                    </div>
                  ) : (
                    <div key={i} className={`${toneClass} whitespace-pre-wrap`}>
                      {line.text || '\u00A0'}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}

          <form
            onSubmit={(e) => {
              e.preventDefault();
              runCommand(input);
            }}
            className="mt-4 flex items-center gap-2"
          >
            <label htmlFor="cli-input" className="font-mono text-emerald-400 shrink-0">
              iremide@cloud-shell:~$
            </label>
            <input
              id="cli-input"
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              autoComplete="off"
              spellCheck={false}
              aria-label="CLI command input"
              placeholder="Type a command (e.g. help)"
              className="w-full bg-transparent font-mono text-xs text-slate-100 placeholder:text-slate-600 focus:outline-none sm:text-[13px]"
            />
          </form>
        </div>

        <div className="flex flex-wrap items-center gap-2 border-t border-[#1E2430] bg-[#0E1219] px-4 py-2.5">
          <span className="font-mono text-[11px] text-slate-500">Quick commands:</span>
          {COMMANDS.map((cmd) => (
            <button
              key={cmd}
              type="button"
              onClick={() => runCommand(cmd)}
              className="rounded border border-[#232936] bg-[#141821] px-2.5 py-1 font-mono text-[11px] text-slate-300 whitespace-nowrap shrink-0 transition-colors hover:border-sky-500/50 hover:text-sky-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400"
            >
              {cmd}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
