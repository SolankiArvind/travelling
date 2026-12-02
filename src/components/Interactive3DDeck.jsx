import { useState } from 'react';
import { DESTINATIONS } from '../data/travelData';
import { ArrowRightIcon, MapPinIcon, StarIcon } from './Icons';

export default function Interactive3DDeck({ onSelectDestination }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const deckItems = DESTINATIONS.slice(0, 5);

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % deckItems.length);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + deckItems.length) % deckItems.length);
  };

  const activeItem = deckItems[activeIndex];

  return (
    <section
      id="showcase-3d"
      className="relative overflow-hidden bg-stone-950 py-20 text-white lg:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[480px] w-[480px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-amber-500/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <span className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-amber-300">
              Interactive 3D Deck
            </span>
            <h2 className="font-display mt-4 text-3xl font-semibold leading-tight sm:text-4xl lg:text-5xl">
              Flip through our signature escapes in 3D.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-stone-300 sm:text-base">
              Cycle through our most requested expeditions. Click any layered postcard to bring it
              forward, or open the full day-by-day itinerary.
            </p>

            <div className="mt-8 rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-md">
              <div className="flex items-center justify-between text-xs text-amber-300">
                <span className="inline-flex items-center gap-1 font-semibold uppercase tracking-wider">
                  <MapPinIcon className="h-3.5 w-3.5" />
                  {activeItem.country} · {activeItem.duration}
                </span>
                <span className="inline-flex items-center gap-1 text-white">
                  <StarIcon className="h-3.5 w-3.5 text-amber-400" />
                  {activeItem.rating.toFixed(1)}
                </span>
              </div>
              <h3 className="font-display mt-2 text-2xl font-semibold text-white">
                {activeItem.title}
              </h3>
              <p className="mt-2 text-sm text-stone-300">{activeItem.description}</p>

              <div className="mt-5 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onSelectDestination(activeItem)}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-amber-300 px-5 py-2.5 text-sm font-semibold text-stone-950 transition duration-200 hover:-translate-y-0.5 hover:bg-amber-200 hover:shadow-[0_10px_30px_rgba(252,211,77,0.3)]"
                >
                  <span>Inspect Itinerary</span>
                  <ArrowRightIcon className="h-4 w-4" />
                </button>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous destination card"
                    className="cursor-pointer rounded-full border border-white/20 bg-white/5 px-3.5 py-2 text-xs font-semibold text-white transition hover:border-amber-300/60 hover:bg-white/15"
                  >
                    ← Prev
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next destination card"
                    className="cursor-pointer rounded-full border border-white/20 bg-white/5 px-3.5 py-2 text-xs font-semibold text-white transition hover:border-amber-300/60 hover:bg-white/15"
                  >
                    Next →
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div
              className="relative mx-auto flex h-[410px] w-full max-w-lg items-center justify-center sm:h-[450px]"
              style={{ perspective: '1400px' }}
            >
              {deckItems.map((item, idx) => {
                const offset = (idx - activeIndex + deckItems.length) % deckItems.length;
                const isFront = offset === 0;

                // Arrange cards in a 3D fanned stack behind the active card
                const translateX = offset * 28;
                const translateZ = -offset * 70;
                const rotateY = -offset * 7;
                const rotateZ = offset * 2.2;
                const opacity = Math.max(0.35, 1 - offset * 0.16);
                const zIndex = deckItems.length - offset;

                return (
                  <div
                    key={item.id}
                    onClick={() => (isFront ? onSelectDestination(item) : setActiveIndex(idx))}
                    style={{
                      zIndex,
                      opacity,
                      transform: `translate3d(${translateX}px, ${offset * 4}px, ${translateZ}px) rotateY(${rotateY}deg) rotateZ(${rotateZ}deg)`,
                      transformStyle: 'preserve-3d',
                    }}
                    className={`group absolute inset-x-4 top-4 bottom-4 cursor-pointer overflow-hidden rounded-3xl border transition-all duration-500 ease-out sm:inset-x-8 ${
                      isFront
                        ? 'border-amber-300/50 shadow-[0_30px_70px_rgba(0,0,0,0.65)] hover:-translate-y-2 hover:scale-[1.02]'
                        : 'border-white/15 shadow-2xl hover:border-amber-300/40'
                    }`}
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-stone-950/90 via-stone-950/20 to-transparent" />

                    <div
                      className="absolute bottom-6 left-6 right-6"
                      style={{ transform: 'translateZ(24px)' }}
                    >
                      <span className="inline-block rounded-full bg-white/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-amber-200 backdrop-blur-md">
                        {item.tag} · ${item.price.toLocaleString()}
                      </span>
                      <h4 className="font-display mt-2 text-2xl font-semibold text-white">
                        {item.title}
                      </h4>
                      <p className="mt-1 text-xs text-stone-300">
                        {isFront ? 'Click card to view full itinerary' : 'Click to bring forward'}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
