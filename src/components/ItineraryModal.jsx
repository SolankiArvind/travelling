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
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#3e2a1d]/75 p-4 backdrop-blur-sm"
      onClick={handleClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-[#f6f3ec] text-[#5a3e2b] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={handleClose}
          aria-label="Close modal"
          className="absolute right-4 top-4 z-10 cursor-pointer rounded-full bg-[#f6f3ec]/95 p-2 text-[#5a3e2b] shadow-sm backdrop-blur-sm transition hover:bg-[#d5851f] hover:text-white"
        >
          <CloseIcon className="h-5 w-5" />
        </button>

        {destination && (
          <div className="relative h-56 w-full bg-[#ede7db] sm:h-64">
            <img
              src={destination.image}
              alt={destination.title}
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#3e2a1d]/85 via-transparent to-transparent" />
            <div className="absolute bottom-5 left-6 right-6 text-[#f6f3ec]">
              <div className="flex items-center gap-3 text-xs font-medium text-[#87a96b]">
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
              <p className="text-sm leading-relaxed text-[#5a3e2b]/85">{destination.description}</p>
              <div className="mt-5">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-[#d5851f]">
                  Signature Highlights
                </h4>
                <ul className="mt-3 space-y-2.5">
                  {destination.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-[#5a3e2b]/90">
                      <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#87a96b]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </>
          ) : (
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#d5851f]">
                Bespoke Trip Request
              </p>
              <h3 className="font-display mt-1 text-2xl font-semibold text-[#5a3e2b] sm:text-3xl">
                Design your custom journey
              </h3>
              <p className="mt-2 text-sm text-[#5a3e2b]/80">
                Tell us where you’re dreaming of going, and a regional specialist will reply within 24 hours with a tailored draft itinerary.
              </p>
            </div>
          )}

          {sent ? (
            <div className="mt-6 rounded-2xl border border-[#87a96b]/50 bg-[#87a96b]/15 p-5 text-center">
              <p className="font-semibold text-[#5a3e2b]">Inquiry received!</p>
              <p className="mt-1 text-sm text-[#5a3e2b]/80">
                Our trip designer will reach out to you shortly with custom dates and availability.
              </p>
              <button
                type="button"
                onClick={handleClose}
                className="mt-4 cursor-pointer rounded-full bg-[#5a3e2b] px-5 py-2 text-xs font-semibold text-[#f6f3ec] hover:bg-[#d5851f]"
              >
                Done
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-6 space-y-3 border-t border-[#5a3e2b]/15 pt-6">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your full name"
                  className="rounded-xl border border-[#5a3e2b]/25 bg-white px-4 py-2.5 text-sm text-[#5a3e2b] placeholder:text-[#5a3e2b]/45 focus:border-[#87a96b] focus:outline-none"
                />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email address"
                  className="rounded-xl border border-[#5a3e2b]/25 bg-white px-4 py-2.5 text-sm text-[#5a3e2b] placeholder:text-[#5a3e2b]/45 focus:border-[#87a96b] focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="w-full cursor-pointer rounded-full bg-[#d5851f] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#5a3e2b]"
              >
                {destination
                  ? `Request Custom Quote · From ₹${destination.price.toLocaleString('en-IN')}`
                  : 'Request Custom Itinerary'}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
