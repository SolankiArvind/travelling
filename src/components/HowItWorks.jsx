import { PROCESS_STEPS } from '../data/travelData';
import SpotlightCard from './SpotlightCard';

export default function HowItWorks() {
  return (
    <section id="process" className="border-y border-stone-200/80 bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-amber-700">
            How It Works
          </p>
          <h2 className="font-display mt-2 text-3xl font-semibold tracking-tight text-stone-900 sm:text-4xl">
            From first spark to boarding pass
          </h2>
          <p className="mt-3 text-base text-stone-600">
            Four simple steps to turn a rough idea into a deeply personal journey.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS_STEPS.map((item) => (
            <SpotlightCard
              key={item.step}
              className="rounded-2xl border border-stone-200/80 bg-[#FAF8F5] p-6 transition duration-300 hover:-translate-y-1.5 hover:border-amber-300 hover:shadow-xl"
            >
              <span className="font-display inline-flex h-11 w-11 items-center justify-center rounded-full bg-stone-900 text-sm font-semibold text-amber-300 transition duration-300 group-hover:scale-110 group-hover:bg-amber-800 group-hover:text-white">
                {item.step}
              </span>
              <h3 className="font-display mt-5 text-xl font-semibold text-stone-900">
                {item.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-stone-600">{item.description}</p>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  );
}
