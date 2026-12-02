import { useState } from 'react';
import { CheckIcon, ClockIcon, CloseIcon, MapPinIcon } from './Icons';

export default function ItineraryModal({ destination, isOpen, onClose }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  const handleClose = () => {
    setSent(false);
    setName('');
    setEmail('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/70 p-4 backdrop-blur-sm"
      onClick={handleClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={handleClose}
          aria-label="Close modal"
          className="absolute right-4 top-4 z-10 cursor-pointer rounded-full bg-white/90 p-2 text-stone-800 shadow-sm backdrop-blur-sm transition hover:bg-stone-100"
        >
          <CloseIcon className="h-5 w-5" />
        </button>

        {destination && (
          <div className="relative h-56 w-full bg-stone-200 sm:h-64">
            <img
              src={destination.image}
              alt={destination.title}
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-stone-950/75 via-transparent to-transparent" />
            <div className="absolute bottom-5 left-6 right-6 text-white">
              <div className="flex items-center gap-3 text-xs font-medium text-amber-200">
                <span className="inline-flex items-center gap-1">
                  <MapPinIcon className="h-3.5 w-3.5" />
                  {destination.country}
                </span>
                <span className="inline-flex items-center gap-1">
                  <ClockIcon className="h-3.5 w-3.5" />
                  {destination.duration}
                </span>
              </div>
              <h3 className="font-display mt-1 text-2xl font-semibold sm:text-3xl">
                {destination.title}
              </h3>
            </div>
          </div>
        )}

        <div className="p-6 sm:p-8">
          {destination ? (
            <>
              <p className="text-sm leading-relaxed text-stone-600">{destination.description}</p>
              <div className="mt-5">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-stone-900">
                  Signature Highlights
                </h4>
                <ul className="mt-3 space-y-2.5">
                  {destination.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-stone-700">
                      <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </>
          ) : (
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-amber-700">
                Bespoke Trip Request
              </p>
              <h3 className="font-display mt-1 text-2xl font-semibold text-stone-900 sm:text-3xl">
                Design your custom journey
              </h3>
              <p className="mt-2 text-sm text-stone-600">
                Tell us where you’re dreaming of going, and a regional specialist will reply within 24 hours with a tailored draft itinerary.
              </p>
            </div>
          )}

          {sent ? (
            <div className="mt-6 rounded-2xl border border-emerald-200 bg-emerald-50 p-5 text-center">
              <p className="font-semibold text-emerald-900">Inquiry received!</p>
              <p className="mt-1 text-sm text-emerald-700">
                Our trip designer will reach out to you shortly with custom dates and availability.
              </p>
              <button
                type="button"
                onClick={handleClose}
                className="mt-4 cursor-pointer rounded-full bg-stone-900 px-5 py-2 text-xs font-semibold text-white"
              >
                Done
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-6 space-y-3 border-t border-stone-100 pt-6">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your full name"
                  className="rounded-xl border border-stone-300 px-4 py-2.5 text-sm focus:border-stone-900 focus:outline-none"
                />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email address"
                  className="rounded-xl border border-stone-300 px-4 py-2.5 text-sm focus:border-stone-900 focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="w-full cursor-pointer rounded-full bg-stone-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-amber-800"
              >
                {destination
                  ? `Request Custom Quote · From $${destination.price.toLocaleString()}`
                  : 'Request Custom Itinerary'}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
