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
      <div className="relative overflow-hidden rounded-3xl bg-stone-900 px-6 py-14 text-white sm:px-12 lg:px-16 lg:py-20">
        <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-amber-400/15 blur-3xl" />
        <div className="relative mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-amber-300">
            The Seasonal Dispatch
          </p>
          <h2 className="font-display mt-3 text-3xl font-semibold sm:text-4xl">
            Get our 2026 Hidden Places Guide
          </h2>
          <p className="mt-3 text-sm text-stone-300 sm:text-base">
            Monthly field notes, seasonal windows, and off-market boutique stays—no spam, ever.
          </p>

          {submitted ? (
            <div className="mx-auto mt-8 inline-flex items-center gap-2 rounded-full border border-emerald-400/40 bg-emerald-500/15 px-5 py-3 text-sm font-medium text-emerald-200">
              <CheckIcon className="h-4 w-4" />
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
                className="flex-1 rounded-full border border-white/20 bg-white/10 px-5 py-3.5 text-sm text-white placeholder:text-stone-400 focus:border-amber-300 focus:outline-none"
              />
              <button
                type="submit"
                className="cursor-pointer rounded-full bg-amber-300 px-6 py-3.5 text-sm font-semibold text-stone-950 transition hover:bg-amber-200"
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
