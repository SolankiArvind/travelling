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
    <header className="sticky top-0 z-40 border-b border-[#5a3e2b]/15 bg-[#f6f3ec]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <a href="#" className="flex items-center gap-2.5 text-[#5a3e2b]">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#5a3e2b] text-[#d5851f] shadow-sm">
            <CompassIcon className="h-5 w-5" />
          </span>
          <span className="font-display text-xl font-semibold tracking-tight text-[#5a3e2b]">
            Arvid
          </span>
        </a>

        <nav className="hidden items-center gap-6 lg:flex xl:gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap text-sm font-medium text-[#5a3e2b]/80 transition-colors hover:text-[#d5851f]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <button
            type="button"
            onClick={onPlanTrip}
            className="cursor-pointer whitespace-nowrap rounded-full bg-[#5a3e2b] px-5 py-2.5 text-sm font-medium text-[#f6f3ec] shadow-sm transition hover:bg-[#d5851f] hover:text-white active:scale-[0.98]"
          >
            Plan a Trip
          </button>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="rounded-lg p-2 text-[#5a3e2b] hover:bg-[#87a96b]/15 lg:hidden"
          aria-label="Toggle navigation menu"
        >
          {mobileOpen ? <CloseIcon /> : <MenuIcon />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-[#5a3e2b]/15 bg-[#f6f3ec] px-4 py-4 lg:hidden">
          <div className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 text-base font-medium text-[#5a3e2b] hover:bg-[#87a96b]/15 hover:text-[#5a3e2b]"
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
              className="mt-2 w-full rounded-full bg-[#5a3e2b] px-5 py-2.5 text-sm font-medium text-[#f6f3ec] hover:bg-[#d5851f]"
            >
              Plan a Trip
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
