import { useState } from 'react';
import { ArrowUpRight, Check, ExternalLink, Monitor, Smartphone } from 'lucide-react';
import type { PortfolioProject } from '../data/portfolio';

interface PortfolioCardProps {
  project: PortfolioProject;
  onRequestSimilar: (serviceTitle: string) => void;
}

export function PortfolioCard({ project, onRequestSimilar }: PortfolioCardProps) {
  const [previewMode, setPreviewMode] = useState<'desktop' | 'mobile'>('desktop');

  return (
    <article className="overflow-hidden rounded-xl border border-white/12 bg-[#0C1324]">
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Visual Preview Canvas */}
        <div className="border-b border-white/10 bg-[#080D1A] p-6 sm:p-8 lg:col-span-7 lg:border-r lg:border-b-0">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <p className="text-xs font-medium text-slate-400">
              Responsive Layout Preview
            </p>

            {/* Segmented Preview Switch */}
            <div
              role="group"
              aria-label="Preview viewport mode"
              className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-[#0D162B] p-1"
            >
              <button
                type="button"
                onClick={() => setPreviewMode('desktop')}
                className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                  previewMode === 'desktop'
                    ? 'bg-blue-600 text-white'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                <Monitor className="h-3.5 w-3.5" aria-hidden="true" />
                Desktop
              </button>
              <button
                type="button"
                onClick={() => setPreviewMode('mobile')}
                className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                  previewMode === 'mobile'
                    ? 'bg-blue-600 text-white'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                <Smartphone className="h-3.5 w-3.5" aria-hidden="true" />
                Mobile
              </button>
            </div>
          </div>

          {/* Interactive Clean Architectural Mockup for BrightNest Cleaning Co. */}
          <div className="mt-6 flex min-h-[320px] items-center justify-center rounded-lg border border-white/10 bg-[#050811] p-4 sm:p-6">
            {previewMode === 'desktop' ? (
              <div className="w-full overflow-hidden rounded-lg border border-slate-200/20 bg-white text-slate-900">
                {/* Browser Chrome */}
                <div className="flex items-center justify-between border-b border-slate-200 bg-slate-100 px-3.5 py-2">
                  <span className="text-[11px] font-semibold tracking-tight text-slate-700">
                    {project.name}
                  </span>
                  <span className="text-[11px] text-slate-500">
                    Concept Demo
                  </span>
                </div>

                {/* Simulated Site Content */}
                <div className="p-5 sm:p-6">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                    <span className="font-display text-sm font-bold text-slate-900">
                      BrightNest Cleaning Co.
                    </span>
                    <div className="hidden sm:flex items-center gap-4 text-[11px] font-medium text-slate-600">
                      <span>Services</span>
                      <span>About</span>
                      <span className="rounded bg-sky-600 px-2.5 py-1 text-white">
                        Request Quote
                      </span>
                    </div>
                  </div>

                  <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-12 sm:items-center">
                    <div className="sm:col-span-7">
                      <p className="text-[11px] font-semibold text-sky-700">
                        Residential & Commercial Care
                      </p>
                      <h4 className="mt-1 font-display text-base font-bold leading-snug text-slate-900 sm:text-lg">
                        Spotless spaces for homes and offices.
                      </h4>
                      <p className="mt-2 text-xs leading-relaxed text-slate-600">
                        Structured service breakdowns with instant quote requests.
                      </p>
                    </div>
                    <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 sm:col-span-5">
                      <p className="text-[11px] font-semibold text-slate-800">
                        Quick Quote Request
                      </p>
                      <div className="mt-2 space-y-1.5 text-[10px] text-slate-500">
                        <div className="rounded border border-slate-200 bg-white px-2 py-1">
                          Service: Home / Deep / Office
                        </div>
                        <div className="rounded border border-slate-200 bg-white px-2 py-1">
                          Property Size & Preferred Date
                        </div>
                        <div className="rounded bg-sky-600 px-2 py-1 text-center font-semibold text-white">
                          Get Free Estimate
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="mt-5 grid grid-cols-3 gap-2.5 border-t border-slate-100 pt-4">
                    <div className="rounded border border-slate-200 bg-slate-50 p-2.5">
                      <p className="text-[11px] font-semibold text-slate-900">Home Cleaning</p>
                      <p className="mt-0.5 text-[10px] text-slate-600">Routine upkeep</p>
                    </div>
                    <div className="rounded border border-slate-200 bg-slate-50 p-2.5">
                      <p className="text-[11px] font-semibold text-slate-900">Deep Cleaning</p>
                      <p className="mt-0.5 text-[10px] text-slate-600">Detailed refresh</p>
                    </div>
                    <div className="rounded border border-slate-200 bg-slate-50 p-2.5">
                      <p className="text-[11px] font-semibold text-slate-900">Office Cleaning</p>
                      <p className="mt-0.5 text-[10px] text-slate-600">Workspace care</p>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="w-[240px] overflow-hidden rounded-2xl border border-white/20 bg-white text-slate-900">
                <div className="flex items-center justify-between border-b border-slate-200 bg-slate-100 px-3.5 py-2">
                  <span className="font-display text-[11px] font-bold text-slate-900">
                    BrightNest
                  </span>
                  <span className="text-[10px] font-medium text-sky-700">Menu</span>
                </div>
                <div className="space-y-3 p-4">
                  <div>
                    <p className="text-[10px] font-semibold text-sky-700">
                      Cleaning Business Concept
                    </p>
                    <p className="mt-1 font-display text-sm font-bold leading-tight text-slate-900">
                      Home, Deep & Office Cleaning
                    </p>
                  </div>
                  <div className="space-y-1.5 text-[10px]">
                    <div className="rounded border border-slate-200 bg-slate-50 px-2.5 py-1.5 font-medium text-slate-800">
                      01. Home Cleaning
                    </div>
                    <div className="rounded border border-slate-200 bg-slate-50 px-2.5 py-1.5 font-medium text-slate-800">
                      02. Deep Cleaning
                    </div>
                    <div className="rounded border border-slate-200 bg-slate-50 px-2.5 py-1.5 font-medium text-slate-800">
                      03. Office Cleaning
                    </div>
                  </div>
                  <div className="rounded bg-sky-600 py-2 text-center text-[11px] font-semibold text-white">
                    Request a Quote
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Project Details */}
        <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5">
          <div>
            {/* Clean unboxed metadata with typographic separator */}
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-blue-400">
              <span>{project.classification}</span>
              <span aria-hidden="true" className="text-slate-500">
                ·
              </span>
              <span className="text-slate-300">{project.category}</span>
            </div>

            <h3 className="mt-4 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
              {project.name}
            </h3>

            <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
              {project.description}
            </p>

            <ul className="mt-6 space-y-2.5 border-t border-white/10 pt-5">
              {project.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-slate-300">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-white/10 pt-6">
            <a
              href={project.liveDemoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-blue-500 active:bg-blue-700 whitespace-nowrap shrink-0"
            >
              VIEW LIVE DEMO
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => onRequestSimilar(project.inquiryServiceTitle)}
              className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-medium text-slate-200 transition-colors duration-150 hover:border-white/30 hover:bg-white/10 whitespace-nowrap shrink-0 cursor-pointer"
            >
              Request Similar Site
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
