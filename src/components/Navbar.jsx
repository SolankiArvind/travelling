import { useState } from 'react';
import { CloseIcon, CompassIcon, MenuIcon } from './Icons';

export default function Navbar({ onPlanTrip }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { label: 'Destinations', href: '#destinations' },
    { label: '3D Showcase', href: '#showcase-3d' },
    { label: 'Seasons', href: '#seasons' },
    { label: 'How It Works', href: '#process' },
    { label: 'Journeys', href: '#packages' },
    { label: 'FAQ', href: '#faq' },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-stone-200/70 bg-[#FAF8F5]/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <a href="#" className="flex items-center gap-2.5 text-stone-900">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-stone-900 text-amber-300">
            <CompassIcon className="h-5 w-5" />
          </span>
          <span className="font-display text-xl font-semibold tracking-tight">Arvid</span>
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-stone-600 transition-colors hover:text-stone-900"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <button
            type="button"
            onClick={onPlanTrip}
            className="cursor-pointer rounded-full bg-stone-900 px-5 py-2.5 text-sm font-medium text-white shadow-sm transition hover:bg-stone-800 active:scale-[0.98]"
          >
            Plan a Trip
          </button>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="rounded-lg p-2 text-stone-700 hover:bg-stone-200/60 md:hidden"
          aria-label="Toggle navigation menu"
        >
          {mobileOpen ? <CloseIcon /> : <MenuIcon />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-stone-200 bg-[#FAF8F5] px-4 py-4 md:hidden">
          <div className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 text-base font-medium text-stone-700 hover:bg-stone-200/50"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onPlanTrip();
              }}
              className="mt-2 w-full rounded-full bg-stone-900 px-5 py-2.5 text-sm font-medium text-white"
            >
              Plan a Trip
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
