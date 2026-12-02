import { TESTIMONIALS } from '../data/travelData';
import { StarIcon } from './Icons';
import SpotlightCard from './SpotlightCard';

export default function Testimonials() {
  return (
    <section id="stories" className="border-y border-stone-200/80 bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-amber-700">
              Traveler Stories
            </p>
            <h2 className="font-display mt-2 text-3xl font-semibold tracking-tight text-stone-900 sm:text-4xl">
              Notes from recent journeys
            </h2>
          </div>
          <p className="text-sm text-stone-500">Rated 4.9 / 5 across 1,400+ verified trips</p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
          {TESTIMONIALS.map((item) => (
            <SpotlightCard
              key={item.name}
              className="rounded-2xl border border-stone-200 bg-[#FAF8F5] p-7 transition duration-300 hover:-translate-y-1.5 hover:border-amber-300 hover:shadow-xl"
            >
              <figure className="flex h-full flex-col justify-between">
                <div>
                  <div className="flex gap-1 text-amber-500">
                    {Array.from({ length: 5 }).map((_, idx) => (
                      <StarIcon key={idx} className="h-4 w-4" />
                    ))}
                  </div>
                  <blockquote className="mt-4 text-sm leading-relaxed text-stone-700 sm:text-base">
                    “{item.quote}”
                  </blockquote>
                </div>
                <figcaption className="mt-6 border-t border-stone-200 pt-4">
                  <p className="font-semibold text-stone-900">{item.name}</p>
                  <p className="text-xs text-stone-500">
                    {item.location} · <span className="text-amber-800">{item.trip}</span>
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
