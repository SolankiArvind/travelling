import { TESTIMONIALS } from '../data/travelData';
import { StarIcon } from './Icons';
import SpotlightCard from './SpotlightCard';

export default function Testimonials() {
  return (
    <section id="stories" className="border-y border-[#5a3e2b]/15 bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[#d5851f]">
              Traveler Stories
            </p>
            <h2 className="font-display mt-2 text-3xl font-semibold tracking-tight text-[#5a3e2b] sm:text-4xl">
              Notes from recent journeys
            </h2>
          </div>
          <p className="text-sm font-medium text-[#87a96b]">
            Rated 4.9 / 5 across 1,400+ verified trips
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:mt-12 lg:grid-cols-3 lg:gap-8">
          {TESTIMONIALS.map((item) => (
            <SpotlightCard
              key={item.name}
              spotlightColor="rgba(213, 133, 31, 0.16)"
              className="rounded-2xl border border-[#5a3e2b]/15 bg-[#f6f3ec] p-7 transition duration-300 hover:-translate-y-1.5 hover:border-[#87a96b] hover:shadow-xl"
            >
              <figure className="flex h-full flex-col justify-between">
                <div>
                  <div className="flex gap-1 text-[#d5851f]">
                    {Array.from({ length: 5 }).map((_, idx) => (
                      <StarIcon key={idx} className="h-4 w-4" />
                    ))}
                  </div>
                  <blockquote className="mt-4 text-sm leading-relaxed text-[#5a3e2b]/85 sm:text-base">
                    “{item.quote}”
                  </blockquote>
                </div>
                <figcaption className="mt-6 border-t border-[#5a3e2b]/15 pt-4">
                  <p className="font-semibold text-[#5a3e2b]">{item.name}</p>
                  <p className="text-xs text-[#5a3e2b]/65">
                    {item.location} · <span className="font-medium text-[#87a96b]">{item.trip}</span>
                  </p>
                </figcaption>
              </figure>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  );
}
