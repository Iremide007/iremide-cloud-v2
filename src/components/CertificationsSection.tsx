import { Award, ExternalLink, ShieldCheck } from 'lucide-react';
import { CERTIFICATIONS, CERTIFICATION_DOMAINS } from '@/src/data/portfolio';

export function CertificationsSection() {
  return (
    <section id="certifications" className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-4 border-b border-[#1E2430] pb-6 sm:flex-row sm:items-end">
        <div>
          <h2 className="font-display text-2xl font-bold tracking-tight text-slate-50 sm:text-3xl">
            Certifications &amp; Cloud Credentials
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-slate-400">
            Five active multi-cloud credentials spanning Google Cloud Platform and Oracle Cloud Infrastructure.
          </p>
        </div>
        <div className="font-mono text-xs text-slate-400 whitespace-nowrap shrink-0">
          {CERTIFICATIONS.length} Active Certifications
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {CERTIFICATIONS.map((cert) => (
          <article
            key={cert.id}
            className="flex flex-col justify-between rounded-xl border border-[#232936] bg-[#11141B] p-6"
          >
            <div>
              <div className="flex items-center justify-between gap-2 font-mono text-xs">
                <span className="inline-flex items-center gap-1.5 text-emerald-400">
                  <ShieldCheck className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{cert.issuer}</span>
                </span>
                <span className="tabular-nums text-slate-400">{cert.validity}</span>
              </div>

              <h3 className="mt-3 font-display text-base font-semibold leading-snug text-slate-50">
                {cert.title}
              </h3>
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-[#1E2430] pt-4 text-xs">
              <span className="font-mono text-slate-400">{cert.level}</span>
              <a
                href={cert.verifyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-mono text-sky-400 hover:text-sky-300 transition-colors"
              >
                <span>Credential</span>
                <ExternalLink className="h-3 w-3 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </article>
        ))}

        <div className="flex flex-col justify-between rounded-xl border border-[#232936] bg-[#0E1219] p-6">
          <div>
            <div className="flex items-center gap-2 font-mono text-xs text-sky-400">
              <Award className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Multi-Cloud Coverage</span>
            </div>
            <h3 className="mt-3 font-display text-base font-semibold text-slate-100">
              GCP + OCI + Foundational Azure &amp; AWS
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-slate-400">
              Combining Google Cloud Professional Architect depth with Oracle Cloud Architect Associate and Workspace administration.
            </p>
          </div>
          <div className="mt-5 border-t border-[#1E2430] pt-4 font-mono text-xs text-emerald-400">
            Active through 2027 – 2029
          </div>
        </div>
      </div>

      <div className="mt-6 rounded-xl border border-[#232936] bg-[#11141B] p-6 sm:p-8">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {CERTIFICATION_DOMAINS.map((domain) => (
            <div key={domain.title} className="space-y-2.5">
              <h4 className="font-mono text-xs font-semibold text-sky-400">{domain.title}</h4>
              <ul className="space-y-1.5 text-xs leading-relaxed text-slate-300">
                {domain.items.map((point) => (
                  <li key={point} className="flex items-start gap-2">
                    <span className="text-slate-500 shrink-0" aria-hidden="true">·</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
