import { useState } from 'react';
import { DESTINATIONS, SEASONAL_PICKS } from '../data/travelData';
import { ArrowRightIcon } from './Icons';

const SEASONS = Object.keys(SEASONAL_PICKS);

export default function SeasonalGuide({ onSelectDestination }) {
  const [activeSeason, setActiveSeason] = useState('Spring');
  const current = SEASONAL_PICKS[activeSeason];

  const handleOpenPick = (destinationId) => {
    const match = DESTINATIONS.find((d) => d.id === destinationId);
    if (match) {
      onSelectDestination(match);
    }
  };

  return (
    <section id="seasons" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-amber-700">
            Seasonal Calendar
          </p>
          <h2 className="font-display mt-2 text-3xl font-semibold tracking-tight text-stone-900 sm:text-4xl">
            Where to go, when it shines
          </h2>
        </div>

        <div className="flex flex-wrap gap-2">
          {SEASONS.map((season) => {
            const isActive = activeSeason === season;
            return (
              <button
                key={season}
                type="button"
                onClick={() => setActiveSeason(season)}
                className={`cursor-pointer rounded-full px-4 py-2 text-sm font-medium transition ${
                  isActive
                    ? 'bg-amber-800 text-white shadow-sm'
                    : 'border border-stone-300 bg-white text-stone-700 hover:bg-stone-100'
                }`}
              >
                {season}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-8 rounded-3xl border border-stone-200 bg-white p-6 shadow-sm sm:p-8">
        <div className="flex flex-col justify-between gap-2 border-b border-stone-100 pb-6 sm:flex-row sm:items-center">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-amber-700">
              {current.months}
            </span>
            <h3 className="font-display mt-1 text-2xl font-semibold text-stone-900">
              {current.headline}
            </h3>
          </div>
          <span className="text-xs font-medium text-stone-500">
            Handpicked {activeSeason.toLowerCase()} windows
          </span>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
          {current.picks.map((pick) => (
            <div
              key={pick.region}
              onClick={() => handleOpenPick(pick.destinationId)}
              className="group flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-stone-200/80 bg-[#FAF8F5] transition hover:shadow-lg sm:flex-row"
            >
              <div className="aspect-[16/10] w-full shrink-0 overflow-hidden bg-stone-200 sm:aspect-square sm:w-44">
                <img
                  src={pick.image}
                  alt={pick.region}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <span className="inline-block rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-semibold text-amber-900">
                    {pick.temp}
                  </span>
                  <h4 className="font-display mt-2.5 text-lg font-semibold text-stone-900 group-hover:text-amber-800">
                    {pick.region}
                  </h4>
                  <p className="mt-1 text-sm text-stone-600">{pick.vibe}</p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-stone-900">
                  Explore itinerary
                  <ArrowRightIcon className="h-3.5 w-3.5 text-amber-700 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
