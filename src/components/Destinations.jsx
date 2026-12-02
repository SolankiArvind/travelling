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
          <p className="text-xs font-semibold uppercase tracking-widest text-[#d5851f]">
            Curated Destinations
          </p>
          <h2 className="font-display mt-2 text-3xl font-semibold tracking-tight text-[#5a3e2b] drop-shadow-[0_1px_1px_rgba(255,255,255,0.9)] sm:text-4xl">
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
                className={`cursor-pointer whitespace-nowrap rounded-full px-3.5 py-2 text-xs font-medium transition sm:px-4 sm:text-sm ${
                  isActive
                    ? 'bg-[#5a3e2b] text-[#f6f3ec] shadow-sm'
                    : 'border border-[#5a3e2b]/20 bg-white/80 text-[#5a3e2b] hover:border-[#87a96b] hover:bg-[#87a96b]/15'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      {searchQuery && (
        <div className="mt-6 flex items-center justify-between rounded-xl border border-[#87a96b]/40 bg-[#87a96b]/15 px-4 py-2.5 text-sm text-[#5a3e2b]">
          <span>
            Showing results for <strong className="font-semibold">"{searchQuery}"</strong>
          </span>
          <button
            type="button"
            onClick={onClearSearch}
            className="cursor-pointer font-semibold text-[#d5851f] underline hover:text-[#5a3e2b]"
          >
            Clear filter
          </button>
        </div>
      )}

      {destinations.length === 0 ? (
        <div className="mt-12 rounded-2xl border border-dashed border-[#5a3e2b]/30 bg-white/80 p-12 text-center">
          <p className="font-display text-xl font-medium text-[#5a3e2b]">
            No matching journeys found
          </p>
          <p className="mt-2 text-sm text-[#5a3e2b]/70">
            Try clearing your search or selecting another travel style.
          </p>
          <button
            type="button"
            onClick={() => {
              onSelectCategory('All');
              onClearSearch();
            }}
            className="mt-5 cursor-pointer rounded-full bg-[#5a3e2b] px-5 py-2.5 text-sm font-medium text-[#f6f3ec] hover:bg-[#d5851f]"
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
              className="group flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-[#5a3e2b]/15 bg-white shadow-sm hover:border-[#87a96b] hover:shadow-2xl"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-[#ede7db]">
                <img
                  src={item.image}
                  alt={`${item.title} in ${item.country}`}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                />
                <span
                  style={{ transform: 'translateZ(20px)' }}
                  className="absolute left-4 top-4 rounded-full bg-[#f6f3ec]/95 px-3 py-1 text-xs font-semibold text-[#5a3e2b] shadow-sm backdrop-blur-sm transition duration-300 group-hover:bg-[#87a96b] group-hover:text-white"
                >
                  {item.tag}
                </span>
                <span className="absolute bottom-4 right-4 inline-flex items-center gap-1 rounded-full bg-[#5a3e2b]/85 px-2.5 py-1 text-xs font-medium text-[#f6f3ec] backdrop-blur-sm">
                  <StarIcon className="h-3.5 w-3.5 text-[#d5851f]" />
                  {item.rating.toFixed(1)}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center justify-between text-xs font-medium text-[#5a3e2b]/70">
                  <span className="inline-flex items-center gap-1 font-semibold text-[#87a96b]">
                    <MapPinIcon className="h-3.5 w-3.5" />
                    {item.country}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <ClockIcon className="h-3.5 w-3.5" />
                    {item.duration}
                  </span>
                </div>

                <h3 className="font-display mt-2.5 text-xl font-semibold text-[#5a3e2b] transition-colors group-hover:text-[#d5851f]">
                  {item.title}
                </h3>
                <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#5a3e2b]/80">
                  {item.description}
                </p>

                <div className="mt-auto flex items-center justify-between border-t border-[#5a3e2b]/10 pt-5">
                  <div>
                    <span className="text-xs text-[#5a3e2b]/65">From</span>
                    <p className="text-lg font-bold text-[#5a3e2b]">
                      ₹{item.price.toLocaleString('en-IN')}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#5a3e2b] transition-transform duration-300 group-hover:translate-x-1.5 group-hover:text-[#d5851f]">
                    View Itinerary
                    <ArrowRightIcon className="h-4 w-4 text-[#d5851f]" />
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
