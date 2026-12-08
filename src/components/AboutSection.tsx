export function AboutSection() {
  return (
    <section id="about" className="bg-white py-20 text-slate-900 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Mission & Narrative */}
          <div className="lg:col-span-6">
            <p className="text-sm font-semibold text-blue-600">About NEXORA DIGITAL</p>
            <h2
              className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Thoughtful web design built around real business goals.
            </h2>
            <p className="mt-6 text-base leading-relaxed text-slate-600">
              Your website is often the first place a prospective customer evaluates your
              credibility. NEXORA DIGITAL exists to help small businesses, startups,
              entrepreneurs, and local or regional service providers replace confusing, outdated
              pages with clear, modern digital storefronts.
            </p>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Operating as an online digital agency serving clients in the United States, United
              Kingdom, Canada, and Australia, we focus on clean visual hierarchy, fast performance,
              and intuitive inquiry journeys—without inflated agency overhead or vague promises.
            </p>
          </div>

          {/* Values & Approach */}
          <div className="lg:col-span-6">
            <div className="divide-y divide-slate-200 border-t border-b border-slate-200">
              <div className="py-6">
                <h3 className="font-display text-lg font-semibold text-slate-900">
                  01. Purposeful Structure
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Every heading, service section, and call to action is organized to answer
                  visitor questions quickly and guide qualified prospects to contact you.
                </p>
              </div>

              <div className="py-6">
                <h3 className="font-display text-lg font-semibold text-slate-900">
                  02. Honest Collaboration
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  We communicate in plain language, set transparent expectations on scope before
                  building, and stay accountable through every stage from concept to launch.
                </p>
              </div>

              <div className="py-6">
                <h3 className="font-display text-lg font-semibold text-slate-900">
                  03. Craft Across Every Viewport
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  From smartphones to wide desktop monitors, we build clean, accessible layouts
                  with readable typography and reliable navigation.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
