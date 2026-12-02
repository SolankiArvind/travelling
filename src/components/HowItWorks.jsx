import { PROCESS_STEPS } from '../data/travelData';
import SpotlightCard from './SpotlightCard';

export default function HowItWorks() {
  return (
    <section id="process" className="border-y border-[#5a3e2b]/15 bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#d5851f]">
            How It Works
          </p>
          <h2 className="font-display mt-2 text-3xl font-semibold tracking-tight text-[#5a3e2b] sm:text-4xl">
            From first spark to boarding pass
          </h2>
          <p className="mt-3 text-base text-[#5a3e2b]/80">
            Four simple steps to turn a rough idea into a deeply personal journey.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS_STEPS.map((item) => (
            <SpotlightCard
              key={item.step}
              spotlightColor="rgba(135, 169, 107, 0.2)"
              className="rounded-2xl border border-[#5a3e2b]/15 bg-[#f6f3ec] p-6 transition duration-300 hover:-translate-y-1.5 hover:border-[#87a96b] hover:shadow-xl"
            >
              <span className="font-display inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#5a3e2b] text-sm font-semibold text-[#f6f3ec] transition duration-300 group-hover:scale-110 group-hover:bg-[#d5851f] group-hover:text-white">
                {item.step}
              </span>
              <h3 className="font-display mt-5 text-xl font-semibold text-[#5a3e2b]">
                {item.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#5a3e2b]/80">{item.description}</p>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  );
}
