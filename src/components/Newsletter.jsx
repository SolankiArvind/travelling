import { useState } from 'react';
import { CheckIcon } from './Icons';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
    setEmail('');
  };

  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="relative overflow-hidden rounded-3xl bg-[#5a3e2b] px-6 py-14 text-[#f6f3ec] shadow-xl sm:px-12 lg:px-16 lg:py-20">
        <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-[#87a96b]/25 blur-3xl" />
        <div className="absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-[#d5851f]/20 blur-3xl" />
        <div className="relative mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#87a96b]">
            The Seasonal Dispatch
          </p>
          <h2 className="font-display mt-3 text-3xl font-semibold text-[#f6f3ec] drop-shadow-sm sm:text-4xl">
            Get our 2026 Hidden Places Guide
          </h2>
          <p className="mt-3 text-sm text-[#f6f3ec]/85 sm:text-base">
            Monthly field notes, seasonal windows, and off-market boutique stays—no spam, ever.
          </p>

          {submitted ? (
            <div className="mx-auto mt-8 inline-flex items-center gap-2 rounded-full border border-[#87a96b]/60 bg-[#87a96b]/25 px-5 py-3 text-sm font-medium text-[#f6f3ec]">
              <CheckIcon className="h-4 w-4 text-[#87a96b]" />
              You’re on the list! Check your inbox for our 2026 guide.
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="flex-1 rounded-full border border-[#f6f3ec]/25 bg-white/10 px-5 py-3.5 text-sm text-[#f6f3ec] placeholder:text-[#f6f3ec]/60 focus:border-[#d5851f] focus:outline-none"
              />
              <button
                type="submit"
                className="cursor-pointer rounded-full bg-[#d5851f] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#87a96b]"
              >
                Subscribe
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
