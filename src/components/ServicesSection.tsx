import { CORE_SERVICES } from '../data/services';
import { ServiceCard } from './ServiceCard';

interface ServicesSectionProps {
  onSelectService: (serviceTitle: string) => void;
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  return (
    <section id="services" className="border-t border-slate-200/80 bg-slate-50 py-20 text-slate-900 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-blue-600">Our Services</p>
          <h2
            className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl"
            style={{ textWrap: 'balance' }}
          >
            Web solutions tailored to how your business wins customers.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600">
            Select a service below to pre-fill your project inquiry, or tell us about your
            requirements in the contact section.
          </p>
        </div>

        {/* Balanced asymmetric bento grid across 7 services */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {CORE_SERVICES.map((service, idx) => {
            let spanClass = '';
            if (idx === 0) {
              spanClass = 'md:col-span-2 lg:col-span-2';
            } else if (idx === CORE_SERVICES.length - 1) {
              spanClass = 'md:col-span-2 lg:col-span-2';
            }

            return (
              <ServiceCard
                key={service.id}
                service={service}
                className={spanClass}
                onInquire={onSelectService}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
