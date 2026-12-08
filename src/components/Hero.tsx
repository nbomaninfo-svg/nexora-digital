import { useState } from 'react';
import { ArrowRight, Layers } from 'lucide-react';
import { motion } from 'motion/react';
import { TARGET_MARKETS } from '../data/agency';

interface HeroProps {
  onGetWebsite: () => void;
}

export function Hero({ onGetWebsite }: HeroProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#060A14] pt-14 pb-20 sm:pt-20 sm:pb-28 lg:pt-24 lg:pb-32"
    >
      {/* Subtle architectural electric blue & violet gradient wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_65%_55%_at_70%_15%,rgba(37,99,235,0.16),transparent_65%),radial-gradient(ellipse_45%_45%_at_20%_85%,rgba(124,58,237,0.12),transparent_65%)]"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Core Proposition */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <p className="text-sm font-medium tracking-wide text-blue-400">
              Digital Presence. Real Growth.
            </p>

            <h1
              className="mt-4 font-display font-bold tracking-tight text-white leading-[1.08]"
              style={{
                fontSize: 'clamp(2.25rem, 4vw, 3.65rem)',
                textWrap: 'balance',
              }}
            >
              We Build Digital Experiences That Grow Businesses.
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
              NEXORA DIGITAL is an online digital agency designing and building fast,
              mobile-responsive websites for small businesses, startups, entrepreneurs, and
              service providers. Every site is structured to earn visitor trust and turn traffic
              into real customer inquiries.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onGetWebsite}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-blue-500 active:bg-blue-700 whitespace-nowrap shrink-0 cursor-pointer"
              >
                Get Your Website
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <a
                href="#portfolio"
                className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-slate-100 transition-colors duration-150 hover:border-white/30 hover:bg-white/10 whitespace-nowrap shrink-0"
              >
                Explore Our Work
              </a>
            </div>

            <div className="mt-10 border-t border-white/10 pt-6">
              <p className="text-xs font-medium text-slate-400">
                Serving businesses across
              </p>
              <p className="mt-1.5 text-sm font-medium text-slate-200">
                {TARGET_MARKETS.join(' · ')}
              </p>
            </div>
          </motion.div>

          {/* Right Column: High-Fidelity Agency Showcase Visual */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <div className="overflow-hidden rounded-xl border border-white/12 bg-[#0C1324]">
              <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
                <div className="flex items-center gap-2 text-xs text-slate-400">
                  <Layers className="h-3.5 w-3.5 text-blue-400" aria-hidden="true" />
                  <span>Responsive Architecture · Multi-Device Craft</span>
                </div>
                <span className="text-xs text-slate-500">NEXORA DIGITAL</span>
              </div>

              <div className="relative aspect-[16/10] w-full bg-[#090F1E]">
                {!imageError ? (
                  <img
                    src="/src/assets/images/hero_agency_showcase_1796705095650.jpg"
                    alt="Modular dark interface design frames showcasing responsive website architecture by NEXORA DIGITAL"
                    referrerPolicy="no-referrer"
                    onError={() => setImageError(true)}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-slate-900 via-[#0B152B] to-indigo-950 p-8 text-center">
                    <Layers className="h-10 w-10 text-blue-400" aria-hidden="true" />
                    <p className="mt-3 font-display text-base font-semibold text-white">
                      NEXORA DIGITAL Web Architecture
                    </p>
                    <p className="mt-1 text-xs text-slate-400">
                      Responsive interfaces engineered for conversion
                    </p>
                  </div>
                )}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060A14]/45 via-transparent to-transparent"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
