import { ExternalLink } from 'lucide-react';
import { TARGET_MARKETS } from '../data/agency';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-[#04070E] py-12 text-slate-400">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <a href="#home" className="font-display text-lg font-bold tracking-tight text-white">
              NEXORA DIGITAL
            </a>
            <p className="mt-2 text-sm font-medium text-blue-400">
              Digital Presence. Real Growth.
            </p>
            <p className="mt-3 text-xs leading-relaxed text-slate-400">
              Online digital agency crafting responsive business websites for small businesses,
              startups, entrepreneurs, and service providers.
            </p>
            <p className="mt-3 text-xs text-slate-500">
              Serving {TARGET_MARKETS.join(' · ')}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:gap-14">
            <div>
              <h3 className="font-display text-xs font-semibold tracking-wide text-slate-200">
                Navigation
              </h3>
              <ul className="mt-3 space-y-2 text-sm">
                <li>
                  <a href="#about" className="transition-colors hover:text-white">
                    About
                  </a>
                </li>
                <li>
                  <a href="#services" className="transition-colors hover:text-white">
                    Services
                  </a>
                </li>
                <li>
                  <a href="#portfolio" className="transition-colors hover:text-white">
                    Portfolio
                  </a>
                </li>
                <li>
                  <a href="#process" className="transition-colors hover:text-white">
                    Our Process
                  </a>
                </li>
                <li>
                  <a href="#faq" className="transition-colors hover:text-white">
                    FAQ
                  </a>
                </li>
                <li>
                  <a href="#contact" className="transition-colors hover:text-white">
                    Contact
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-display text-xs font-semibold tracking-wide text-slate-200">
                Featured Demo
              </h3>
              <ul className="mt-3 space-y-2 text-sm">
                <li>
                  <a
                    href="https://dawn-credit-004d.nbomaninfo.workers.dev"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
                  >
                    BrightNest Cleaning Co.
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </li>
                <li className="text-xs text-slate-500">
                  Concept Project / Fictional Business Demo
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {currentYear} NEXORA DIGITAL. All rights reserved.</p>
          <p>Web Design &amp; Responsive Front-End Development</p>
        </div>
      </div>
    </footer>
  );
}
