import { PROCESS_STEPS } from '../data/agency';

export function ProcessSection() {
  return (
    <section id="process" className="bg-white py-20 text-slate-900 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-blue-600">Our Process</p>
          <h2
            className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl"
            style={{ textWrap: 'balance' }}
          >
            A structured four-step workflow from idea to launch.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600">
            Every project follows a clear sequence so you always know what is being prepared,
            reviewed, and built next.
          </p>
        </div>

        <ol className="mt-14 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS_STEPS.map((step) => (
            <li
              key={step.number}
              className="border-t-2 border-slate-900/15 pt-6 transition-colors duration-150 hover:border-blue-600"
            >
              <span className="font-display text-sm font-bold tabular-nums text-blue-600">
                {step.number}.
              </span>
              <h3 className="mt-3 font-display text-xl font-bold tracking-tight text-slate-900">
                {step.title}
              </h3>
              <p className="mt-2 text-sm font-semibold text-slate-800">
                {step.description}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                {step.detail}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
