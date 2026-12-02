import { STATS } from '../data/travelData';
import { CheckIcon } from './Icons';

export default function ExperienceSection({ onPlanTrip }) {
  const pillars = [
    'Locally vetted boutique stays — never cookie-cutter chains',
    'Flexible itineraries with real-time concierge adjustments',
    'Direct support for conservation & community-led hosts',
  ];

  return (
    <section id="experience" className="bg-[#5a3e2b] py-20 text-[#f6f3ec] lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-3xl bg-[#3e2a1d] shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1200&q=80"
                alt="Wooden boat docked on a tranquil mountain lake at golden hour"
                loading="lazy"
                className="aspect-[4/5] w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#3e2a1d]/80 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 rounded-2xl border border-[#87a96b]/40 bg-[#3e2a1d]/85 p-5 backdrop-blur-md">
                <p className="text-xs font-semibold uppercase tracking-widest text-[#87a96b]">
                  The Arvid Standard
                </p>
                <p className="mt-1 text-sm text-[#f6f3ec]/90">
                  Every itinerary is tested in person by our regional directors before it ever reaches your calendar.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#87a96b]">
              Why Travel With Us
            </p>
            <h2 className="font-display mt-3 text-3xl font-semibold leading-tight text-[#f6f3ec] drop-shadow-[0_2px_10px_rgba(62,42,29,0.5)] sm:text-4xl lg:text-5xl">
              Crafted for presence, not checklists.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#f6f3ec]/85">
              Great travel isn’t about cramming ten landmarks into forty-eight hours. We handle
              every transfer, private access pass, and hidden reservation so you can stay immersed
              in the moment.
            </p>

            <ul className="mt-8 space-y-4">
              {pillars.map((pillar) => (
                <li key={pillar} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#87a96b]/25 text-[#87a96b]">
                    <CheckIcon className="h-3.5 w-3.5" />
                  </span>
                  <span className="text-sm text-[#f6f3ec]/90 sm:text-base">{pillar}</span>
                </li>
              ))}
            </ul>

            <div className="mt-10 grid grid-cols-2 gap-6 border-t border-[#f6f3ec]/15 pt-8 sm:grid-cols-4">
              {STATS.map((stat) => (
                <div key={stat.label}>
                  <p className="font-display text-2xl font-semibold text-[#d5851f] sm:text-3xl">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-xs text-[#f6f3ec]/75">{stat.label}</p>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={onPlanTrip}
              className="mt-10 cursor-pointer rounded-full bg-[#d5851f] px-7 py-3.5 text-sm font-semibold text-white shadow-lg transition hover:bg-[#87a96b]"
            >
              Speak With a Trip Designer
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
