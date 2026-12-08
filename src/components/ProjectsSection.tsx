import { useEffect, useState } from 'react';
import {
  Activity,
  ArrowRight,
  Check,
  Copy,
  Cpu,
  Database,
  ExternalLink,
  GitBranch,
  Globe,
  Layers,
  Workflow,
} from 'lucide-react';
import {
  PROJECTS,
  type ArchitectureLayer,
  type ArchitectureNode,
  type ProjectCategory,
  type ProjectItem,
} from '@/src/data/portfolio';

function LayerIcon({ layer }: { layer: ArchitectureLayer }) {
  switch (layer) {
    case 'edge':
      return <Globe className="h-4 w-4 text-sky-400 shrink-0" aria-hidden="true" />;
    case 'compute':
      return <Cpu className="h-4 w-4 text-emerald-400 shrink-0" aria-hidden="true" />;
    case 'data':
      return <Database className="h-4 w-4 text-amber-400 shrink-0" aria-hidden="true" />;
    case 'observability':
      return <Activity className="h-4 w-4 text-slate-300 shrink-0" aria-hidden="true" />;
  }
}

function TopologyDiagram({
  region,
  pattern,
  nodes,
}: {
  region: string;
  pattern: string;
  nodes: ArchitectureNode[];
}) {
  const [selectedId, setSelectedId] = useState(nodes[0]?.id ?? '');
  const activeNode = nodes.find((n) => n.id === selectedId) ?? nodes[0];

  return (
    <div className="rounded-lg border border-[#232936] bg-[#0B0E14] p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#1E2430] pb-3">
        <div className="text-xs font-medium text-slate-300">{pattern}</div>
        <div className="font-mono text-[11px] text-slate-400 whitespace-nowrap">{region}</div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-4 md:gap-2">
        {nodes.map((node, index) => {
          const isSelected = node.id === activeNode?.id;
          return (
            <div key={node.id} className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setSelectedId(node.id)}
                aria-pressed={isSelected}
                className={`w-full rounded-lg border p-3 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400 ${
                  isSelected
                    ? 'border-sky-500/50 bg-[#141A24]'
                    : 'border-[#232936] bg-[#10131A] hover:border-slate-600'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <LayerIcon layer={node.layer} />
                  <span className="font-mono text-[10px] text-slate-400 truncate">{node.protocol}</span>
                </div>
                <div className="mt-2.5 text-xs font-semibold text-slate-100 truncate">{node.label}</div>
                <div className="mt-0.5 text-[11px] text-slate-400 truncate">{node.sublabel}</div>
              </button>
              {index < nodes.length - 1 && (
                <ArrowRight className="hidden h-4 w-4 shrink-0 text-slate-600 md:block" aria-hidden="true" />
              )}
            </div>
          );
        })}
      </div>

      {activeNode && (
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#1E2430] pt-3 text-xs">
          <div className="text-slate-300">
            <span className="font-mono font-semibold text-sky-400">{activeNode.label}:</span>{' '}
            {activeNode.detail}
          </div>
          <span className="font-mono text-[11px] text-slate-500 whitespace-nowrap">
            Click node to inspect
          </span>
        </div>
      )}
    </div>
  );
}

function ProjectCard({
  project,
  defaultTabSignal,
}: {
  project: ProjectItem;
  defaultTabSignal: { tab: 'overview' | 'architecture'; nonce: number };
}) {
  const [activeTab, setActiveTab] = useState<'overview' | 'architecture'>('overview');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (defaultTabSignal.nonce > 0) {
      setActiveTab(defaultTabSignal.tab);
    }
  }, [defaultTabSignal]);

  const handleCopySnippet = async () => {
    try {
      await navigator.clipboard.writeText(project.architecture.snippetCode);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <article className="rounded-xl border border-[#232936] bg-[#11141B] p-6 sm:p-8">
      <div className="flex flex-col justify-between gap-4 border-b border-[#1E2430] pb-6 md:flex-row md:items-start">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-slate-400">
            <span className="text-sky-400">{project.index}.</span>
            <span>{project.category}</span>
            <span className="text-slate-600" aria-hidden="true">·</span>
            <span>{project.architecture.region}</span>
            <span className="text-slate-600" aria-hidden="true">·</span>
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-slate-300 hover:text-sky-300 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400"
            >
              <GitBranch className="h-3 w-3 shrink-0" aria-hidden="true" />
              <span>{project.repoRef}</span>
              <ExternalLink className="h-3 w-3 shrink-0" aria-hidden="true" />
            </a>
          </div>

          <h3 className="mt-2 font-display text-xl font-semibold tracking-tight text-slate-50 sm:text-2xl">
            {project.title}
          </h3>
          <p className="mt-1 text-sm text-slate-400">{project.subtitle}</p>
        </div>

        <div
          role="tablist"
          aria-label={`${project.title} views`}
          className="inline-flex self-start rounded-lg border border-[#232936] bg-[#0B0E14] p-0.5 shrink-0"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'overview'}
            onClick={() => setActiveTab('overview')}
            className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-md px-3.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400 ${
              activeTab === 'overview'
                ? 'bg-[#1A202C] text-slate-100'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Layers className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Overview</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'architecture'}
            onClick={() => setActiveTab('architecture')}
            className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-md px-3.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400 ${
              activeTab === 'architecture'
                ? 'bg-sky-500/15 text-sky-300'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Workflow className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Architecture &amp; Code</span>
          </button>
        </div>
      </div>

      {activeTab === 'overview' ? (
        <div className="mt-6 space-y-6">
          <p className="max-w-3xl text-sm leading-relaxed text-slate-300 sm:text-base">
            {project.summary}
          </p>

          <div className="grid grid-cols-1 gap-4 border-y border-[#1E2430] py-5 sm:grid-cols-3">
            {project.outcomes.map((outcome) => (
              <div key={outcome.label}>
                <div className="text-xs text-slate-400">{outcome.label}</div>
                <div className="mt-1 font-mono text-xl font-semibold tabular-nums text-emerald-400">
                  {outcome.value}
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 font-mono text-xs text-slate-300">
              <span className="text-slate-500">Stack:</span>
              {project.stack.map((tech, idx) => (
                <span key={tech} className="inline-flex items-center gap-3">
                  <span>{tech}</span>
                  {idx < project.stack.length - 1 && (
                    <span className="text-slate-600" aria-hidden="true">·</span>
                  )}
                </span>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setActiveTab('architecture')}
              className="inline-flex min-h-[36px] items-center gap-1.5 font-mono text-xs font-medium text-sky-400 hover:text-sky-300 transition-colors whitespace-nowrap shrink-0"
            >
              <span>Inspect Topology &amp; Snippet</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      ) : (
        <div className="mt-6 space-y-5">
          <TopologyDiagram
            region={project.architecture.region}
            pattern={project.architecture.pattern}
            nodes={project.architecture.nodes}
          />

          <div className="overflow-hidden rounded-lg border border-[#232936] bg-[#0B0E14]">
            <div className="flex items-center justify-between gap-4 border-b border-[#1E2430] bg-[#0E1219] px-4 py-2.5">
              <div className="flex items-center gap-2 font-mono text-xs text-slate-300 truncate">
                <span>{project.architecture.snippetFilename}</span>
                <span className="text-slate-600" aria-hidden="true">·</span>
                <span className="text-slate-400 uppercase">{project.architecture.snippetLanguage}</span>
              </div>

              <button
                type="button"
                onClick={handleCopySnippet}
                className="inline-flex min-h-[32px] items-center gap-1.5 rounded border border-[#232936] bg-[#141821] px-2.5 py-1 font-mono text-[11px] text-slate-300 whitespace-nowrap shrink-0 transition-colors hover:border-slate-500 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400"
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
              <code>{project.architecture.snippetCode}</code>
            </pre>
          </div>
        </div>
      )}
    </article>
  );
}

const FILTER_OPTIONS: ('All' | ProjectCategory)[] = [
  'All',
  'Multi-Cloud & IaC',
  'FinOps & Automation',
  'Mobile & On-Device ML',
];

export function ProjectsSection({
  defaultTabSignal,
}: {
  defaultTabSignal: { tab: 'overview' | 'architecture'; nonce: number };
}) {
  const [selectedCategory, setSelectedCategory] = useState<'All' | ProjectCategory>('All');

  const visibleProjects =
    selectedCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === selectedCategory);

  return (
    <section id="projects" className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-4 border-b border-[#1E2430] pb-6 lg:flex-row lg:items-end">
        <div>
          <h2 className="font-display text-2xl font-bold tracking-tight text-slate-50 sm:text-3xl">
            Key Projects &amp; Cloud Systems
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-slate-400">
            Multi-cloud Terraform infrastructure, serverless GCP cost automation, and privacy-first on-device engineering.
          </p>
        </div>

        <div
          role="group"
          aria-label="Filter projects by category"
          className="inline-flex flex-wrap items-center gap-1 self-start rounded-lg border border-[#232936] bg-[#11141B] p-1 lg:self-auto"
        >
          {FILTER_OPTIONS.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedCategory(category)}
                className={`min-h-[34px] rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400 ${
                  active
                    ? 'bg-sky-500/15 text-sky-300'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {category === 'All' ? `All (${PROJECTS.length})` : category}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-8 space-y-8">
        {visibleProjects.map((project) => (
          <ProjectCard key={project.id} project={project} defaultTabSignal={defaultTabSignal} />
        ))}
      </div>
    </section>
  );
}
