import { useRef, useState } from 'react';
import { DRIVER_REVIEWS, SUPPORTED_MAKES } from '../data/workshopData';

export function MakesAndReviews() {
  const carouselRef = useRef<HTMLDivElement | null>(null);
  const [activeSlide, setActiveSlide] = useState(0);

  const handleCarouselScroll = () => {
    const el = carouselRef.current;
    if (!el) return;
    const firstCard = el.firstElementChild as HTMLElement | null;
    if (!firstCard) return;

    const step = firstCard.offsetWidth + 16; // card width + gap-4
    const index = Math.round(el.scrollLeft / step);
    const clamped = Math.max(0, Math.min(DRIVER_REVIEWS.length - 1, index));
    if (clamped !== activeSlide) {
      setActiveSlide(clamped);
    }
  };

  const scrollToSlide = (index: number) => {
    const el = carouselRef.current;
    if (!el) return;
    const card = el.children[index] as HTMLElement | undefined;
    if (!card) return;
    el.scrollTo({ left: card.offsetLeft, behavior: 'smooth' });
    setActiveSlide(index);
  };

  return (
    <section
      id="reviews"
      className="scroll-mt-24 bg-[#FFFFFF] py-16 md:py-24"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Anchored Supported Makes Logo Strip */}
        <div className="py-7 sm:py-8 border-y border-[#E2E6EC]">
          <p className="text-xs font-medium text-[#525B66]">
            Regularly serviced makes in our bays
          </p>
                    <ul
            aria-label="Regularly serviced vehicle makes"
            className="mt-5 grid grid-cols-4 lg:flex lg:items-center lg:justify-between gap-x-6 gap-y-6"
          >
            {SUPPORTED_MAKES.map((make) => (
              <li
                key={make.name}
                title={make.name}
                className="flex items-center justify-center"
              >
                <img
                  src={make.logo}
                  alt={make.name}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className={`${make.sizeClass} w-auto max-w-[96px] sm:max-w-[110px] object-contain grayscale contrast-125 opacity-75 hover:opacity-100 transition-opacity duration-200 select-none`}
                />
              </li>
            ))}
          </ul>

        </div>

        {/* Driver Reviews */}
        <div className="pt-14 md:pt-20">
          <div className="flex items-end justify-between gap-4 mb-7 md:mb-10">
            <h2 className="text-3xl md:text-4xl font-semibold tracking-[-0.03em] text-[#111418]">
              What Harare drivers say
            </h2>
            <span className="md:hidden text-xs font-medium text-[#525B66] whitespace-nowrap">
              Swipe &rarr;
            </span>
          </div>

          <div
            ref={carouselRef}
            onScroll={handleCarouselScroll}
            className="flex md:grid md:grid-cols-3 gap-4 md:gap-5 overflow-x-auto md:overflow-visible snap-x snap-mandatory no-scrollbar -mx-5 px-5 md:mx-0 md:px-0 pb-1 md:pb-0"
          >
            {DRIVER_REVIEWS.map((review) => (
              <article
                key={review.id}
                className="w-[85%] sm:w-[70%] md:w-auto shrink-0 snap-center bg-[#F5F6F8] border border-[#E2E6EC] rounded-2xl p-5 sm:p-6 flex flex-col justify-between"
              >
                <blockquote className="text-[14.5px] sm:text-[15px] leading-relaxed text-[#111418]">
                  &ldquo;{review.quote}&rdquo;
                </blockquote>

                <div className="mt-5 pt-4 border-t border-[#E2E6EC] flex items-start gap-3">
                  <span
                    aria-hidden="true"
                    className="w-9 h-9 rounded-lg bg-white border border-[#E2E6EC] text-xs font-semibold text-[#111418] inline-flex items-center justify-center shrink-0"
                  >
                    {review.initials}
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-[#111418]">
                      {review.driverName}
                    </p>
                    <p className="mt-0.5 text-xs text-[#525B66] leading-relaxed">
                      {review.vehicle} <span aria-hidden="true">·</span> {review.serviceDone}{' '}
                      <span aria-hidden="true">·</span>{' '}
                      <span className="tabular-nums">{review.dateLabel}</span>
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Mobile carousel position dots */}
          <div
            className="mt-4 flex md:hidden items-center justify-center gap-2"
            role="tablist"
            aria-label="Review slides"
          >
            {DRIVER_REVIEWS.map((review, index) => (
              <button
                key={review.id}
                type="button"
                role="tab"
                aria-selected={activeSlide === index}
                aria-label={`View review ${index + 1} of ${DRIVER_REVIEWS.length}`}
                onClick={() => scrollToSlide(index)}
                className={`h-1.5 rounded-full transition-all cursor-pointer ${
                  activeSlide === index ? 'w-6 bg-[#1A56DB]' : 'w-1.5 bg-[#D1D7E0]'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
