import { useState } from 'react';
import { CATEGORIES } from '../data/travelData';
import { MapPinIcon, SearchIcon, UsersIcon } from './Icons';

export default function Hero({ onSearch }) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [guests, setGuests] = useState('2 Travelers');

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch({ query, category, guests });
    const target = document.getElementById('destinations');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative overflow-hidden bg-[#3e2a1d] text-[#f6f3ec]">
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=2000&q=80"
          alt="Scenic open road through dramatic mountain landscape"
          className="h-full w-full object-cover opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#3e2a1d]/75 via-[#5a3e2b]/45 to-[#3e2a1d]/90" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 pb-14 pt-16 sm:px-6 sm:pb-24 sm:pt-24 lg:px-8 lg:pb-28 lg:pt-32">
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#87a96b]/50 bg-[#87a96b]/20 px-3.5 py-1 text-xs font-medium uppercase tracking-widest text-[#f6f3ec] backdrop-blur-sm">
            Handcrafted Expeditions · 2026
          </span>
          <h1 className="font-display mt-6 text-4xl font-semibold leading-[1.1] tracking-tight text-[#f6f3ec] drop-shadow-[0_4px_20px_rgba(62,42,29,0.75)] sm:text-6xl lg:text-7xl">
            Travel slower. <br />
            <span className="italic text-[#d5851f]">Discover deeper.</span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-[#f6f3ec]/90 drop-shadow-[0_2px_10px_rgba(62,42,29,0.65)] sm:text-lg">
            Bespoke journeys designed by local insiders. From Alpine ridgelines to Kyoto tea houses,
            we craft seamless escapes tailored to how you actually want to feel.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="mt-8 grid grid-cols-1 gap-2 rounded-2xl border border-[#87a96b]/30 bg-[#f6f3ec]/95 p-3 text-[#5a3e2b] shadow-2xl backdrop-blur-md sm:mt-10 sm:grid-cols-2 sm:gap-3 lg:grid-cols-12 lg:items-center lg:rounded-full lg:p-2.5"
        >
          <div className="flex items-center gap-3 rounded-xl px-4 py-2.5 sm:col-span-2 lg:col-span-4">
            <MapPinIcon className="h-5 w-5 shrink-0 text-[#87a96b]" />
            <div className="w-full">
              <label htmlFor="hero-destination" className="block text-[11px] font-semibold uppercase tracking-wider text-[#5a3e2b]/70">
                Destination
              </label>
              <input
                id="hero-destination"
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Italy, Japan, Patagonia..."
                className="w-full bg-transparent text-sm font-medium text-[#5a3e2b] placeholder:text-[#5a3e2b]/45 focus:outline-none"
              />
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-xl border-t border-[#5a3e2b]/15 px-4 py-2.5 sm:border-t-0 lg:col-span-3 lg:border-l">
            <div className="w-full">
              <label htmlFor="hero-style" className="block text-[11px] font-semibold uppercase tracking-wider text-[#5a3e2b]/70">
                Travel Style
              </label>
              <select
                id="hero-style"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full cursor-pointer bg-transparent text-sm font-medium text-[#5a3e2b] focus:outline-none"
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat === 'All' ? 'All Styles' : cat}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-xl border-t border-[#5a3e2b]/15 px-4 py-2.5 sm:border-l sm:border-t-0 lg:col-span-3 lg:border-l">
            <UsersIcon className="h-5 w-5 shrink-0 text-[#87a96b]" />
            <div className="w-full">
              <label htmlFor="hero-guests" className="block text-[11px] font-semibold uppercase tracking-wider text-[#5a3e2b]/70">
                Party Size
              </label>
              <select
                id="hero-guests"
                value={guests}
                onChange={(e) => setGuests(e.target.value)}
                className="w-full cursor-pointer bg-transparent text-sm font-medium text-[#5a3e2b] focus:outline-none"
              >
                <option>Solo Traveler</option>
                <option>2 Travelers</option>
                <option>4+ Group</option>
                <option>Family</option>
              </select>
            </div>
          </div>

          <div className="sm:col-span-2 lg:col-span-2">
            <button
              type="submit"
              className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#d5851f] px-6 py-3.5 text-sm font-semibold text-white shadow-md transition hover:bg-[#5a3e2b] lg:rounded-full"
            >
              <SearchIcon className="h-4 w-4" />
              <span>Explore</span>
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
