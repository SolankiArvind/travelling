import { PACKAGES } from '../data/travelData';
import { CheckIcon } from './Icons';
import Tilt3DCard from './Tilt3DCard';

export default function Packages({ onPlanTrip }) {
  return (
    <section id="packages" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-xs font-semibold uppercase tracking-widest text-[#d5851f]">
          Tailored Tiers
        </p>
        <h2 className="font-display mt-2 text-3xl font-semibold tracking-tight text-[#5a3e2b] sm:text-4xl">
          Choose your level of curation
        </h2>
        <p className="mt-3 text-base text-[#5a3e2b]/80">
          Every journey is custom-built around your dates, pace, and interests.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:mt-14 lg:grid-cols-3 lg:gap-8">
        {PACKAGES.map((pkg) => (
          <Tilt3DCard
            key={pkg.name}
            maxTilt={7}
            className={`flex flex-col rounded-3xl p-6 transition-shadow duration-300 sm:p-8 ${
              pkg.featured
                ? 'border-2 border-[#5a3e2b] bg-[#5a3e2b] text-[#f6f3ec] shadow-xl hover:shadow-[0_25px_60px_rgba(90,62,43,0.4)] md:col-span-2 lg:col-span-1'
                : 'border border-[#5a3e2b]/15 bg-white text-[#5a3e2b] shadow-sm hover:border-[#87a96b] hover:shadow-xl'
            }`}
          >
            <div className="flex items-center justify-between">
              <h3 className="font-display text-2xl font-semibold">{pkg.name}</h3>
              {pkg.featured && (
                <span className="rounded-full bg-[#d5851f] px-3 py-1 text-xs font-semibold text-white">
                  Most Popular
                </span>
              )}
            </div>
            <p className={`mt-2 text-sm ${pkg.featured ? 'text-[#f6f3ec]/80' : 'text-[#5a3e2b]/75'}`}>
              {pkg.subtitle}
            </p>

            <div className="mt-6 flex items-baseline gap-2 border-b border-current/15 pb-6">
              <span className="font-display text-4xl font-semibold">{pkg.price}</span>
              <span className={`text-xs ${pkg.featured ? 'text-[#f6f3ec]/70' : 'text-[#5a3e2b]/65'}`}>
                {pkg.period}
              </span>
            </div>

            <ul className="mt-6 flex-1 space-y-3.5">
              {pkg.features.map((feat) => (
                <li key={feat} className="flex items-start gap-3 text-sm">
                  <CheckIcon
                    className={`mt-0.5 h-4 w-4 shrink-0 ${
                      pkg.featured ? 'text-[#87a96b]' : 'text-[#d5851f]'
                    }`}
                  />
                  <span className={pkg.featured ? 'text-[#f6f3ec]/90' : 'text-[#5a3e2b]/85'}>
                    {feat}
                  </span>
                </li>
              ))}
            </ul>

            <button
              type="button"
              onClick={onPlanTrip}
              className={`mt-8 w-full cursor-pointer rounded-full px-5 py-3 text-sm font-semibold transition duration-200 hover:-translate-y-0.5 ${
                pkg.featured
                  ? 'bg-[#d5851f] text-white hover:bg-[#87a96b] hover:shadow-[0_8px_25px_rgba(135,169,107,0.35)]'
                  : 'bg-[#5a3e2b] text-[#f6f3ec] hover:bg-[#d5851f] hover:text-white hover:shadow-lg'
              }`}
            >
              Start With {pkg.name}
            </button>
          </Tilt3DCard>
        ))}
      </div>
    </section>
  );
}
