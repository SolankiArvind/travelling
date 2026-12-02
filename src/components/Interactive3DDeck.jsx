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
      className="relative overflow-hidden bg-[#5a3e2b] py-20 text-[#f6f3ec] lg:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[480px] w-[480px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#87a96b]/20 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#87a96b]/50 bg-[#87a96b]/20 px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-[#f6f3ec]">
              Interactive 3D Deck
            </span>
            <h2 className="font-display mt-4 text-3xl font-semibold leading-tight text-[#f6f3ec] drop-shadow-[0_2px_12px_rgba(62,42,29,0.5)] sm:text-4xl lg:text-5xl">
              Flip through our signature escapes in 3D.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#f6f3ec]/85 sm:text-base">
              Cycle through our most requested expeditions. Click any layered postcard to bring it
              forward, or open the full day-by-day itinerary.
            </p>

            <div className="mt-8 rounded-2xl border border-[#87a96b]/30 bg-[#3e2a1d]/70 p-5 backdrop-blur-md">
              <div className="flex items-center justify-between text-xs text-[#87a96b]">
                <span className="inline-flex items-center gap-1 font-semibold uppercase tracking-wider">
                  <MapPinIcon className="h-3.5 w-3.5" />
                  {activeItem.country} · {activeItem.duration}
                </span>
                <span className="inline-flex items-center gap-1 text-[#f6f3ec]">
                  <StarIcon className="h-3.5 w-3.5 text-[#d5851f]" />
                  {activeItem.rating.toFixed(1)}
                </span>
              </div>
              <h3 className="font-display mt-2 text-2xl font-semibold text-[#f6f3ec]">
                {activeItem.title}
              </h3>
              <p className="mt-2 text-sm text-[#f6f3ec]/80">{activeItem.description}</p>

              <div className="mt-5 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onSelectDestination(activeItem)}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#d5851f] px-5 py-2.5 text-sm font-semibold text-white transition duration-200 hover:-translate-y-0.5 hover:bg-[#87a96b] hover:shadow-[0_10px_30px_rgba(135,169,107,0.35)]"
                >
                  <span>Inspect Itinerary</span>
                  <ArrowRightIcon className="h-4 w-4" />
                </button>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous destination card"
                    className="cursor-pointer rounded-full border border-[#f6f3ec]/25 bg-white/5 px-3.5 py-2 text-xs font-semibold text-[#f6f3ec] transition hover:border-[#d5851f] hover:bg-[#d5851f]/20"
                  >
                    ← Prev
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next destination card"
                    className="cursor-pointer rounded-full border border-[#f6f3ec]/25 bg-white/5 px-3.5 py-2 text-xs font-semibold text-[#f6f3ec] transition hover:border-[#d5851f] hover:bg-[#d5851f]/20"
                  >
                    Next →
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div
              className="relative mx-auto flex h-[340px] w-full max-w-[330px] items-center justify-center sm:h-[420px] sm:max-w-md lg:h-[450px] lg:max-w-lg"
              style={{ perspective: '1400px' }}
            >
              {deckItems.map((item, idx) => {
                const offset = (idx - activeIndex + deckItems.length) % deckItems.length;
                const isFront = offset === 0;

                const translateX = offset * 14;
                const translateZ = -offset * 60;
                const rotateY = -offset * 5.5;
                const rotateZ = offset * 1.6;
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
                    className={`group absolute inset-x-2 top-3 bottom-3 cursor-pointer overflow-hidden rounded-3xl border transition-all duration-500 ease-out sm:inset-x-6 sm:top-4 sm:bottom-4 ${
                      isFront
                        ? 'border-[#d5851f]/70 shadow-[0_25px_60px_rgba(62,42,29,0.75)] hover:-translate-y-2 hover:scale-[1.02]'
                        : 'border-[#87a96b]/30 shadow-2xl hover:border-[#d5851f]/60'
                    }`}
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#3e2a1d]/95 via-[#5a3e2b]/25 to-transparent" />

                    <div
                      className="absolute bottom-6 left-6 right-6"
                      style={{ transform: 'translateZ(24px)' }}
                    >
                      <span className="inline-block rounded-full bg-[#87a96b]/90 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white backdrop-blur-md">
                        {item.tag} · ₹{item.price.toLocaleString('en-IN')}
                      </span>
                      <h4 className="font-display mt-2 text-2xl font-semibold text-[#f6f3ec] drop-shadow-sm">
                        {item.title}
                      </h4>
                      <p className="mt-1 text-xs text-[#f6f3ec]/85">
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
