import { ArrowRight } from 'lucide-react';
import { WHY_CHOOSE_ITEMS } from '../data/agency';

interface WhyChooseSectionProps {
  onGetStarted: () => void;
}

export function WhyChooseSection({ onGetStarted }: WhyChooseSectionProps) {
  return (
    <section className="border-t border-slate-200/80 bg-slate-50 py-20 text-slate-900 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-blue-600">Why Choose NEXORA</p>
            <h2
              className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Built for clarity, usability, and international reach.
            </h2>
          </div>

          <button
            type="button"
            onClick={onGetStarted}
            className="inline-flex min-h-[44px] items-center justify-center gap-2 self-start rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-slate-800 whitespace-nowrap shrink-0 cursor-pointer"
          >
            Start Your Inquiry
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-10 border-t border-slate-200 pt-10 md:grid-cols-2 lg:grid-cols-3">
          {WHY_CHOOSE_ITEMS.map((item, idx) => (
            <div key={item.id} className="flex flex-col">
              <span className="font-display text-xs font-semibold tabular-nums text-violet-700">
                0{idx + 1}
              </span>
              <h3 className="mt-2 font-display text-lg font-semibold text-slate-900">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
