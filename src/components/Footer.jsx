import { CompassIcon } from './Icons';

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="border-t border-stone-200 bg-[#FAF8F5]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <a href="#" className="flex items-center gap-2.5 text-stone-900">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-stone-900 text-amber-300">
                <CompassIcon className="h-4 w-4" />
              </span>
              <span className="font-display text-lg font-semibold">Arvid</span>
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-stone-600">
              Designing thoughtful, low-impact journeys for curious travelers around the globe.
            </p>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-stone-900">
              Explore
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm text-stone-600">
              <li>
                <a href="#destinations" className="hover:text-stone-900">
                  Destinations
                </a>
              </li>
              <li>
                <a href="#experience" className="hover:text-stone-900">
                  Why Arvid
                </a>
              </li>
              <li>
                <a href="#packages" className="hover:text-stone-900">
                  Tailored Tiers
                </a>
              </li>
              <li>
                <a href="#stories" className="hover:text-stone-900">
                  Traveler Stories
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-stone-900">
              Contact
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm text-stone-600">
              <li>hello@arvidtravel.com</li>
              <li>+1 (415) 555-0194</li>
              <li>Zurich · Kyoto · San Francisco</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-stone-200 pt-8 text-xs text-stone-500 sm:flex-row">
          <p>© {CURRENT_YEAR} Arvid Travel. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-stone-800">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-stone-800">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
