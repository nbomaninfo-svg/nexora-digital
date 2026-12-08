import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../data/agency';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="faq" className="border-t border-slate-200/80 bg-white py-20 text-slate-900 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="text-sm font-semibold text-blue-600">Frequently Asked Questions</p>
            <h2
              className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Straightforward answers before you start.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Pricing and timelines depend on your specific website goals and scope. Have a
              question not covered here? Include it in your project brief below.
            </p>
            <a
              href="#contact"
              className="mt-6 inline-flex min-h-[40px] items-center text-sm font-semibold text-blue-700 transition-colors hover:text-blue-600"
            >
              Ask us directly in the contact form
            </a>
          </div>

          <div className="lg:col-span-7">
            <div className="divide-y divide-slate-200 border-t border-b border-slate-200">
              {FAQ_ITEMS.map((item) => {
                const isOpen = openId === item.id;
                const panelId = `${item.id}-panel`;
                const triggerId = `${item.id}-trigger`;

                return (
                  <div key={item.id} className="py-1">
                    <h3 className="m-0">
                      <button
                        id={triggerId}
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => toggleItem(item.id)}
                        className="flex w-full items-center justify-between gap-4 py-5 text-left transition-colors hover:text-blue-700 cursor-pointer"
                      >
                        <span className="pr-2">
                          <span className="block text-xs font-medium text-slate-500">
                            {item.topic}
                          </span>
                          <span className="mt-1 block font-display text-base font-semibold text-slate-900 sm:text-lg">
                            {item.question}
                          </span>
                        </span>
                        <ChevronDown
                          className={`h-5 w-5 shrink-0 text-slate-500 transition-transform duration-200 ${
                            isOpen ? 'rotate-180 text-blue-600' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                    </h3>

                    {isOpen && (
                      <div
                        id={panelId}
                        role="region"
                        aria-labelledby={triggerId}
                        className="pb-5 pr-8 text-sm leading-relaxed text-slate-600 sm:text-base"
                      >
                        {item.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
