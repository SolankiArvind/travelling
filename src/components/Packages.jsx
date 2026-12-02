import { PACKAGES } from '../data/travelData';
import { CheckIcon } from './Icons';
import Tilt3DCard from './Tilt3DCard';

export default function Packages({ onPlanTrip }) {
  return (
    <section id="packages" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-xs font-semibold uppercase tracking-widest text-amber-700">
          Tailored Tiers
        </p>
        <h2 className="font-display mt-2 text-3xl font-semibold tracking-tight text-stone-900 sm:text-4xl">
          Choose your level of curation
        </h2>
        <p className="mt-3 text-base text-stone-600">
          Every journey is custom-built around your dates, pace, and interests.
        </p>
      </div>

      <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-3">
        {PACKAGES.map((pkg) => (
          <Tilt3DCard
            key={pkg.name}
            maxTilt={7}
            className={`flex flex-col rounded-3xl p-8 transition-shadow duration-300 ${
              pkg.featured
                ? 'border-2 border-stone-900 bg-stone-900 text-white shadow-xl hover:shadow-[0_25px_60px_rgba(28,25,23,0.35)]'
                : 'border border-stone-200 bg-white text-stone-900 shadow-sm hover:border-amber-300/80 hover:shadow-xl'
            }`}
          >
            <div className="flex items-center justify-between">
              <h3 className="font-display text-2xl font-semibold">{pkg.name}</h3>
              {pkg.featured && (
                <span className="rounded-full bg-amber-300 px-3 py-1 text-xs font-semibold text-stone-950">
                  Most Popular
                </span>
              )}
            </div>
            <p className={`mt-2 text-sm ${pkg.featured ? 'text-stone-300' : 'text-stone-600'}`}>
              {pkg.subtitle}
            </p>

            <div className="mt-6 flex items-baseline gap-2 border-b border-current/10 pb-6">
              <span className="font-display text-4xl font-semibold">{pkg.price}</span>
              <span className={`text-xs ${pkg.featured ? 'text-stone-400' : 'text-stone-500'}`}>
                {pkg.period}
              </span>
            </div>

            <ul className="mt-6 flex-1 space-y-3.5">
              {pkg.features.map((feat) => (
                <li key={feat} className="flex items-start gap-3 text-sm">
                  <CheckIcon
                    className={`mt-0.5 h-4 w-4 shrink-0 ${
                      pkg.featured ? 'text-amber-300' : 'text-amber-700'
                    }`}
                  />
                  <span className={pkg.featured ? 'text-stone-200' : 'text-stone-700'}>{feat}</span>
                </li>
              ))}
            </ul>

            <button
              type="button"
              onClick={onPlanTrip}
              className={`mt-8 w-full cursor-pointer rounded-full px-5 py-3 text-sm font-semibold transition duration-200 hover:-translate-y-0.5 ${
                pkg.featured
                  ? 'bg-amber-300 text-stone-950 hover:bg-amber-200 hover:shadow-[0_8px_25px_rgba(252,211,77,0.35)]'
                  : 'bg-stone-900 text-white hover:bg-amber-800 hover:shadow-lg'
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
