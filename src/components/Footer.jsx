import { CompassIcon } from './Icons';

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="border-t border-[#5a3e2b]/15 bg-[#f6f3ec]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">
          <div className="sm:col-span-2">
            <a href="#" className="flex items-center gap-2.5 text-[#5a3e2b]">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#5a3e2b] text-[#d5851f]">
                <CompassIcon className="h-4 w-4" />
              </span>
              <span className="font-display text-lg font-semibold text-[#5a3e2b]">Arvid</span>
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#5a3e2b]/75">
              Designing thoughtful, low-impact journeys for curious travelers around the globe.
            </p>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[#5a3e2b]">
              Explore
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm text-[#5a3e2b]/75">
              <li>
                <a href="#destinations" className="hover:text-[#d5851f]">
                  Destinations
                </a>
              </li>
              <li>
                <a href="#showcase-3d" className="hover:text-[#d5851f]">
                  3D Showcase
                </a>
              </li>
              <li>
                <a href="#seasons" className="hover:text-[#d5851f]">
                  Seasons
                </a>
              </li>
              <li>
                <a href="#packages" className="hover:text-[#d5851f]">
                  Tailored Tiers
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[#5a3e2b]">
              Contact
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm text-[#5a3e2b]/75">
              <li>hello@arvidtravel.com</li>
              <li>+1 (415) 555-0194</li>
              <li className="text-[#87a96b]">Zurich · Kyoto · San Francisco</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[#5a3e2b]/15 pt-8 text-xs text-[#5a3e2b]/65 sm:flex-row">
          <p>© {CURRENT_YEAR} Arvid Travel. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-[#5a3e2b]">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-[#5a3e2b]">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
