import { useState } from 'react';
import { GraduationCap, Monitor } from 'lucide-react';
import cloudWorkstationSetup from '@/src/assets/images/cloud_workstation_setup_1796754997898.jpg';
import { EDUCATION, EXPERIENCE, PROFILE } from '@/src/data/portfolio';

export function ExperienceSection() {
  const [imageError, setImageError] = useState(false);

  return (
    <section id="experience" className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-4 border-b border-[#1E2430] pb-6 sm:flex-row sm:items-end">
        <div>
          <h2 className="font-display text-2xl font-bold tracking-tight text-slate-50 sm:text-3xl">
            Professional Experience &amp; Education
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-slate-400">
            Hands-on multi-cloud infrastructure operations, technical troubleshooting, and cloud systems training.
          </p>
        </div>
        <div className="font-mono text-xs text-slate-400 whitespace-nowrap shrink-0">
          2022 — Present
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-7">
          {EXPERIENCE.map((item) => (
            <article
              key={item.id}
              className="rounded-xl border border-[#232936] bg-[#11141B] p-6 sm:p-7"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-slate-400">
                <span className="text-sky-400">{item.period}</span>
                <span>{item.location}</span>
              </div>

              <h3 className="mt-2 font-display text-xl font-semibold tracking-tight text-slate-50">
                {item.role}
              </h3>
              <div className="mt-0.5 text-sm font-medium text-slate-300">{item.organization}</div>

              <p className="mt-3 text-sm leading-relaxed text-slate-400">{item.summary}</p>

              <ul className="mt-4 space-y-2 border-t border-[#1E2430] pt-4 text-sm text-slate-300">
                {item.highlights.map((highlight) => (
                  <li key={highlight} className="flex items-start gap-2.5">
                    <span className="font-mono text-xs text-emerald-400 pt-0.5 shrink-0" aria-hidden="true">
                      —
                    </span>
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-4 flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-xs text-slate-400">
                {item.stack.map((tech, idx) => (
                  <span key={tech} className="inline-flex items-center gap-2.5">
                    <span>{tech}</span>
                    {idx < item.stack.length - 1 && (
                      <span className="text-slate-600" aria-hidden="true">·</span>
                    )}
                  </span>
                ))}
              </div>
            </article>
          ))}

          <div className="rounded-xl border border-[#232936] bg-[#11141B] p-6 sm:p-7">
            <div className="flex items-center gap-2 font-mono text-xs text-sky-400">
              <GraduationCap className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Education</span>
            </div>
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {EDUCATION.map((edu) => (
                <div key={edu.id} className="border-t border-[#1E2430] pt-3">
                  <div className="text-sm font-semibold text-slate-100">{edu.credential}</div>
                  <div className="mt-1 text-xs text-slate-400">
                    {edu.institution} · {edu.location}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-6 lg:col-span-5">
          <div className="relative h-60 w-full overflow-hidden rounded-xl border border-[#232936] bg-[#11141B]">
            {imageError ? (
              <div className="flex h-full w-full flex-col items-center justify-center bg-[#11141B] p-6 text-center">
                <Monitor className="h-8 w-8 text-slate-500" aria-hidden="true" />
                <p className="mt-2 font-mono text-xs text-slate-400">Cloud &amp; Systems Engineering</p>
              </div>
            ) : (
              <img
                src={cloudWorkstationSetup}
                alt="Minimalist dark engineering workstation with ultrawide monitor and mechanical keyboard"
                referrerPolicy="no-referrer"
                onError={() => setImageError(true)}
                className="h-full w-full object-cover"
              />
            )}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#090B0E]/90 via-[#090B0E]/40 to-transparent px-5 py-3.5 pt-10">
              <div className="font-mono text-xs text-slate-200">Engineering Focus</div>
              <div className="text-xs text-slate-400">
                Terraform IaC · Least-Privilege IAM · Cost Optimization
              </div>
            </div>
          </div>

          <div className="flex-1 rounded-xl border border-[#232936] bg-[#11141B] p-6">
            <h3 className="font-display text-base font-semibold text-slate-100">
              Technical Skills Matrix
            </h3>
            <div className="mt-4 space-y-4">
              {PROFILE.skillMatrix.map((group) => (
                <div key={group.group} className="border-t border-[#1E2430] pt-3 first:border-t-0 first:pt-0">
                  <div className="font-mono text-xs font-medium text-sky-400">{group.group}</div>
                  <div className="mt-1.5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-slate-300">
                    {group.items.map((item, idx) => (
                      <span key={item} className="inline-flex items-center gap-2.5">
                        <span>{item}</span>
                        {idx < group.items.length - 1 && (
                          <span className="text-slate-600" aria-hidden="true">·</span>
                        )}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
