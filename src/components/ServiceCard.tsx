import { ArrowUpRight } from 'lucide-react';
import type { ServiceItem } from '../data/services';

interface ServiceCardProps {
  service: ServiceItem;
  className?: string;
  onInquire: (serviceTitle: string) => void;
}

export function ServiceCard({ service, className = '', onInquire }: ServiceCardProps) {
  return (
    <article
      className={`flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 transition-colors duration-150 hover:border-blue-300 sm:p-7 ${className}`}
    >
      <div>
        <div className="flex items-center justify-between gap-4">
          <span className="font-display text-sm font-semibold tabular-nums text-blue-600">
            {service.index}
          </span>
          {service.featured && (
            <span className="text-xs font-medium text-violet-700">Core Offering</span>
          )}
        </div>

        <h3 className="mt-4 font-display text-xl font-semibold tracking-tight text-slate-900">
          {service.title}
        </h3>

        <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
          {service.summary}
        </p>
      </div>

      <div className="mt-6 border-t border-slate-100 pt-5">
        <p className="text-xs font-medium text-slate-500">{service.focus}</p>

        <button
          type="button"
          onClick={() => onInquire(service.title)}
          className="mt-4 inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-blue-700 transition-colors duration-150 hover:text-blue-600 whitespace-nowrap cursor-pointer"
        >
          Request This Service
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </article>
  );
}
