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
    <section className="relative overflow-hidden bg-stone-950 text-white">
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=2000&q=80"
          alt="Scenic open road through dramatic mountain landscape"
          className="h-full w-full object-cover opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-stone-950/60 via-stone-950/40 to-stone-950/85" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 pb-20 pt-24 sm:px-6 sm:pb-28 sm:pt-32 lg:px-8">
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-xs font-medium uppercase tracking-widest text-amber-200 backdrop-blur-sm">
            Handcrafted Expeditions · 2026
          </span>
          <h1 className="font-display mt-6 text-4xl font-semibold leading-[1.1] tracking-tight sm:text-6xl lg:text-7xl">
            Travel slower. <br />
            <span className="italic text-amber-200">Discover deeper.</span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-stone-200 sm:text-lg">
            Bespoke journeys designed by local insiders. From Alpine ridgelines to Kyoto tea houses,
            we craft seamless escapes tailored to how you actually want to feel.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="mt-10 grid grid-cols-1 gap-3 rounded-2xl border border-white/15 bg-white/95 p-3 text-stone-900 shadow-2xl backdrop-blur-md sm:grid-cols-2 lg:grid-cols-12 lg:items-center lg:rounded-full lg:p-2.5"
        >
          <div className="flex items-center gap-3 rounded-xl px-4 py-2.5 lg:col-span-4">
            <MapPinIcon className="h-5 w-5 shrink-0 text-amber-700" />
            <div className="w-full">
              <label htmlFor="hero-destination" className="block text-[11px] font-semibold uppercase tracking-wider text-stone-500">
                Destination
              </label>
              <input
                id="hero-destination"
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Italy, Japan, Patagonia..."
                className="w-full bg-transparent text-sm font-medium text-stone-900 placeholder:text-stone-400 focus:outline-none"
              />
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-xl border-stone-200 px-4 py-2.5 lg:col-span-3 lg:border-l">
            <div className="w-full">
              <label htmlFor="hero-style" className="block text-[11px] font-semibold uppercase tracking-wider text-stone-500">
                Travel Style
              </label>
              <select
                id="hero-style"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full cursor-pointer bg-transparent text-sm font-medium text-stone-900 focus:outline-none"
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat === 'All' ? 'All Styles' : cat}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-xl border-stone-200 px-4 py-2.5 lg:col-span-3 lg:border-l">
            <UsersIcon className="h-5 w-5 shrink-0 text-amber-700" />
            <div className="w-full">
              <label htmlFor="hero-guests" className="block text-[11px] font-semibold uppercase tracking-wider text-stone-500">
                Party Size
              </label>
              <select
                id="hero-guests"
                value={guests}
                onChange={(e) => setGuests(e.target.value)}
                className="w-full cursor-pointer bg-transparent text-sm font-medium text-stone-900 focus:outline-none"
              >
                <option>Solo Traveler</option>
                <option>2 Travelers</option>
                <option>4+ Group</option>
                <option>Family</option>
              </select>
            </div>
          </div>

          <div className="lg:col-span-2">
            <button
              type="submit"
              className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-stone-900 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-amber-800 lg:rounded-full"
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
