import { useMemo, useState } from 'react';
import { PORTFOLIO_PROJECTS } from '../data/portfolio';
import { PortfolioCard } from './PortfolioCard';

interface PortfolioSectionProps {
  onRequestSimilar: (serviceTitle: string) => void;
}

export function PortfolioSection({ onRequestSimilar }: PortfolioSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = useMemo(() => {
    const unique = Array.from(new Set(PORTFOLIO_PROJECTS.map((p) => p.category)));
    return ['All', ...unique];
  }, []);

  const visibleProjects = useMemo(() => {
    if (selectedCategory === 'All') {
      return PORTFOLIO_PROJECTS;
    }
    return PORTFOLIO_PROJECTS.filter((p) => p.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <section id="portfolio" className="bg-[#070C18] py-20 text-slate-100 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-blue-400">Portfolio</p>
            <h2
              className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Selected website craftsmanship &amp; concept demonstrations.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-300">
              Explore how we structure responsive layouts, service clarity, and customer
              quote journeys. Concept builds are clearly labeled as fictional demonstrations.
            </p>
          </div>

          {categories.length > 2 && (
            <div
              role="group"
              aria-label="Filter portfolio by category"
              className="flex flex-wrap items-center gap-1 rounded-lg border border-white/10 bg-[#0C1324] p-1"
            >
              {categories.map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                    selectedCategory === category
                      ? 'bg-blue-600 text-white'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="mt-12 space-y-8">
          {visibleProjects.map((project) => (
            <PortfolioCard
              key={project.id}
              project={project}
              onRequestSimilar={onRequestSimilar}
            />
          ))}
        </div>

        <p className="mt-8 text-sm text-slate-400">
          Additional concept builds and published client projects are added to this showcase as
          they launch.
        </p>
      </div>
    </section>
  );
}
