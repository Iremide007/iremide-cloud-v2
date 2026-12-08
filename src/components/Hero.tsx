import { useState } from 'react';
import { ArrowDownRight, Award, Server, Terminal } from 'lucide-react';
import heroCloudDatacenter from '@/src/assets/images/hero_cloud_datacenter_1796754997443.jpg';
import { PROFILE } from '@/src/data/portfolio';

interface HeroProps {
  onInspectArchitecture: () => void;
  onLaunchCli: () => void;
  onJumpToCertifications: () => void;
}

export function Hero({ onInspectArchitecture, onLaunchCli, onJumpToCertifications }: HeroProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <section id="top" className="mx-auto max-w-6xl px-4 pt-12 pb-12 sm:px-6 lg:px-8 lg:pt-16 lg:pb-16">
      <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="flex flex-col justify-between lg:col-span-7">
          <div>
            <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-slate-400">
              <span className="text-sky-400">{PROFILE.role}</span>
              <span className="text-slate-600" aria-hidden="true">·</span>
              <span>{PROFILE.location}</span>
            </div>

            <h1
              className="mt-4 font-display font-bold tracking-tight text-slate-50 leading-[1.08]"
              style={{
                fontSize: 'clamp(2.35rem, 4.4vw, 3.65rem)',
                textWrap: 'balance',
              }}
            >
              {PROFILE.name}
            </h1>

            <button
              type="button"
              onClick={onJumpToCertifications}
              className="mt-4 inline-flex items-center gap-2 text-left text-sm font-medium text-emerald-400 hover:text-emerald-300 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-400"
            >
              <Award className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{PROFILE.certification}</span>
            </button>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300">
              {PROFILE.bio}
            </p>

            <div className="mt-6 border-t border-[#1E2430] pt-5">
              <div className="text-xs font-medium text-slate-400">
                Core Cloud, IaC &amp; Automation Stack
              </div>
              <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1.5 font-mono text-sm text-slate-200">
                {PROFILE.skills.map((skill, index) => (
                  <span key={skill} className="inline-flex items-center gap-3">
                    <span>{skill}</span>
                    {index < PROFILE.skills.length - 1 && (
                      <span className="text-slate-600" aria-hidden="true">·</span>
                    )}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onInspectArchitecture}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-sky-500 px-5 py-2.5 text-sm font-semibold text-slate-950 whitespace-nowrap shrink-0 transition-colors hover:bg-sky-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400"
            >
              <span>Inspect Architecture</span>
              <ArrowDownRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={onLaunchCli}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#2A3241] bg-[#11141B] px-5 py-2.5 text-sm font-medium text-slate-200 whitespace-nowrap shrink-0 transition-colors hover:border-slate-500 hover:bg-[#171B24] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400"
            >
              <Terminal className="h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
              <span>Launch CLI Mode</span>
            </button>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="relative h-72 w-full overflow-hidden rounded-xl border border-[#232936] bg-[#11141B] lg:h-full lg:min-h-[390px]">
            {imageError ? (
              <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#11141B] via-[#151A24] to-[#090B0E] p-6 text-center">
                <Server className="h-10 w-10 text-slate-500" aria-hidden="true" />
                <p className="mt-3 font-mono text-xs text-slate-400">
                  {PROFILE.region} · {PROFILE.runtime}
                </p>
              </div>
            ) : (
              <img
                src={heroCloudDatacenter}
                alt="Enterprise cloud compute racks and fiber-optic patch infrastructure"
                referrerPolicy="no-referrer"
                onError={() => setImageError(true)}
                className="h-full w-full object-cover"
              />
            )}

            <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#090B0E]/95 via-[#090B0E]/55 to-transparent px-5 py-4 pt-12">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <div className="font-mono text-xs text-slate-200">GCP · OCI Multi-Cloud</div>
                  <div className="mt-0.5 text-xs text-slate-400">
                    Terraform IaC, VPC Security &amp; Python Automation
                  </div>
                </div>
                <span className="font-mono text-xs tabular-nums text-emerald-400 whitespace-nowrap shrink-0">
                  5 Active Certs
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-12 grid grid-cols-2 gap-6 border-y border-[#1E2430] py-6 lg:grid-cols-4">
        {PROFILE.baselineMetrics.map((metric) => (
          <div key={metric.label} className="min-w-0">
            <div className="text-xs text-slate-400">{metric.label}</div>
            <div className="mt-1 font-mono text-base font-medium tabular-nums text-slate-100 sm:text-lg">
              {metric.value}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
