import { CATEGORIES } from '../data/travelData';
import { ArrowRightIcon, ClockIcon, MapPinIcon, StarIcon } from './Icons';
import Tilt3DCard from './Tilt3DCard';

export default function Destinations({
  destinations,
  activeCategory,
  onSelectCategory,
  searchQuery,
  onClearSearch,
  onSelectDestination,
}) {
  return (
    <section id="destinations" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-amber-700">
            Curated Destinations
          </p>
          <h2 className="font-display mt-2 text-3xl font-semibold tracking-tight text-stone-900 sm:text-4xl">
            Where will your next chapter begin?
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => onSelectCategory(category)}
                className={`cursor-pointer rounded-full px-4 py-2 text-sm font-medium transition ${
                  isActive
                    ? 'bg-stone-900 text-white shadow-sm'
                    : 'border border-stone-300 bg-white text-stone-700 hover:border-stone-400 hover:bg-stone-100'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      {searchQuery && (
        <div className="mt-6 flex items-center justify-between rounded-xl border border-amber-200 bg-amber-50 px-4 py-2.5 text-sm text-amber-900">
          <span>
            Showing results for <strong className="font-semibold">"{searchQuery}"</strong>
          </span>
          <button
            type="button"
            onClick={onClearSearch}
            className="cursor-pointer font-semibold underline hover:text-amber-700"
          >
            Clear filter
          </button>
        </div>
      )}

      {destinations.length === 0 ? (
        <div className="mt-12 rounded-2xl border border-dashed border-stone-300 bg-white p-12 text-center">
          <p className="font-display text-xl font-medium text-stone-800">
            No matching journeys found
          </p>
          <p className="mt-2 text-sm text-stone-500">
            Try clearing your search or selecting another travel style.
          </p>
          <button
            type="button"
            onClick={() => {
              onSelectCategory('All');
              onClearSearch();
            }}
            className="mt-5 cursor-pointer rounded-full bg-stone-900 px-5 py-2.5 text-sm font-medium text-white hover:bg-stone-800"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {destinations.map((item) => (
            <Tilt3DCard
              key={item.id}
              maxTilt={8}
              onClick={() => onSelectDestination(item)}
              className="group flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-stone-200/80 bg-white shadow-sm hover:border-amber-300/70 hover:shadow-2xl"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-stone-200">
                <img
                  src={item.image}
                  alt={`${item.title} in ${item.country}`}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                />
                <span
                  style={{ transform: 'translateZ(20px)' }}
                  className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-stone-900 shadow-sm backdrop-blur-sm transition duration-300 group-hover:bg-amber-300"
                >
                  {item.tag}
                </span>
                <span className="absolute bottom-4 right-4 inline-flex items-center gap-1 rounded-full bg-stone-950/75 px-2.5 py-1 text-xs font-medium text-white backdrop-blur-sm">
                  <StarIcon className="h-3.5 w-3.5 text-amber-400" />
                  {item.rating.toFixed(1)}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center justify-between text-xs font-medium text-stone-500">
                  <span className="inline-flex items-center gap-1 text-amber-800">
                    <MapPinIcon className="h-3.5 w-3.5" />
                    {item.country}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <ClockIcon className="h-3.5 w-3.5" />
                    {item.duration}
                  </span>
                </div>

                <h3 className="font-display mt-2.5 text-xl font-semibold text-stone-900 transition-colors group-hover:text-amber-800">
                  {item.title}
                </h3>
                <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-stone-600">
                  {item.description}
                </p>

                <div className="mt-auto flex items-center justify-between border-t border-stone-100 pt-5">
                  <div>
                    <span className="text-xs text-stone-500">From</span>
                    <p className="text-lg font-bold text-stone-900">
                      ${item.price.toLocaleString()}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-stone-900 transition-transform duration-300 group-hover:translate-x-1.5">
                    View Itinerary
                    <ArrowRightIcon className="h-4 w-4 text-amber-700" />
                  </span>
                </div>
              </div>
            </Tilt3DCard>
          ))}
        </div>
      )}
    </section>
  );
}
