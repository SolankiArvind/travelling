import { useState } from 'react';
import { FAQS } from '../data/travelData';

export default function FaqSection({ onPlanTrip }) {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#d5851f]">
            Good to Know
          </p>
          <h2 className="font-display mt-2 text-3xl font-semibold tracking-tight text-[#5a3e2b] sm:text-4xl">
            Frequently asked questions
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#5a3e2b]/80 sm:text-base">
            Have a specific route, dietary request, or multi-generational group in mind? Our trip
            designers are happy to walk through every detail.
          </p>
          <button
            type="button"
            onClick={onPlanTrip}
            className="mt-6 cursor-pointer rounded-full border border-[#5a3e2b] px-6 py-2.5 text-sm font-semibold text-[#5a3e2b] transition hover:bg-[#5a3e2b] hover:text-[#f6f3ec]"
          >
            Ask a Question
          </button>
        </div>

        <div className="space-y-3 lg:col-span-7">
          {FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={faq.question}
                className="overflow-hidden rounded-2xl border border-[#5a3e2b]/15 bg-white transition hover:border-[#87a96b]"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 px-6 py-5 text-left"
                  aria-expanded={isOpen}
                >
                  <span className="font-semibold text-[#5a3e2b]">{faq.question}</span>
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#87a96b]/20 text-lg font-medium text-[#5a3e2b]">
                    {isOpen ? '−' : '+'}
                  </span>
                </button>
                {isOpen && (
                  <div className="border-t border-[#5a3e2b]/10 px-6 pb-5 pt-3 text-sm leading-relaxed text-[#5a3e2b]/80">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
