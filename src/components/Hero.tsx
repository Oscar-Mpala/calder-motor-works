import { ArrowDown, ArrowRight } from 'lucide-react';
import { WORKSHOP_INFO } from '../data/workshopData';

export function Hero() {
  return (
    <section
      id="top"
      className="relative bg-[linear-gradient(180deg,#E9EBEE_0%,#ECEEF0_60%,#F1F2F4_88%,#ECEEF0_100%)] lg:h-[100dvh] lg:min-h-[640px] lg:max-h-[920px] flex flex-col justify-between pt-20 lg:pt-[86px] pb-8 lg:pb-7 overflow-hidden"
    >
      {/* Desktop: Enlarged, mirrored studio car anchored cleanly to bottom-right of hero stage */}
      <div
        aria-hidden="true"
        className="hidden lg:block pointer-events-none select-none absolute bottom-0 right-[2%] xl:right-[4%] z-10 h-[82%] max-h-[760px] aspect-video studio-car-mask"
      >
        <img
          src="/images/hero-car.jpeg"
          alt=""
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover -scale-x-100 block"
        />
      </div>

      <div className="relative z-20 max-w-7xl mx-auto w-full px-5 sm:px-8 flex-1 flex flex-col justify-between">
        {/* Top-Left Architectural Headline (single vertical axis with CALDER logo & CTA card) */}
        <div className="max-w-lg">
          <h1 className="text-[38px] sm:text-5xl lg:text-[54px] xl:text-[62px] font-semibold tracking-[-0.03em] leading-[1.03] text-[#111418] [text-wrap:balance]">
            Honest Servicing.
            <br />
            Priced Upfront.
          </h1>
          <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[#525B66] max-w-[400px]">
            Fixed-menu servicing, brakes, suspension, and diagnostics for daily drivers and work
            bakkies in Harare. No surprise bills when you collect your keys.
          </p>
        </div>

        {/* Mobile/Tablet: Full-bleed edge-to-edge vehicle stage (zero side borders, clean flow) */}
        <div className="lg:hidden -mx-5 sm:-mx-8 mt-4 aspect-video w-[calc(100%+2.5rem)] sm:w-[calc(100%+4rem)] studio-car-mask">
          <img
            src="/images/hero-car.jpeg"
            alt="Deep navy hatchback in three-quarter studio view with bonnet raised revealing a clean engine bay"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover -scale-x-100 block select-none pointer-events-none"
          />
        </div>

        {/* Bottom Anchor Row: Sleek Cobalt Estimator Card (left) + Workshop Origin Tag (right) */}
        <div className="mt-4 lg:mt-0 flex items-end justify-between gap-6">
          <div className="bg-[#1A56DB] text-white rounded-2xl p-5 w-full sm:max-w-[300px] shadow-lg shadow-[#111418]/12">
            <p className="text-[15px] font-medium leading-snug text-white">
              Know your service cost in 30 seconds.
            </p>

            <a
              href="#estimator"
              className="mt-3.5 inline-flex items-center justify-between gap-3 rounded-full bg-white text-[#111418] hover:bg-[#F5F6F8] pl-4 pr-1.5 py-1.5 text-sm font-medium transition-colors w-full whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#1A56DB] group"
            >
              <span>Calculate Estimate</span>
              <span
                aria-hidden="true"
                className="w-7 h-7 rounded-full bg-[#111418] text-white inline-flex items-center justify-center shrink-0 transition-transform group-hover:translate-x-0.5"
              >
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </a>

            <a
              href="#services"
              className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-white/85 hover:text-white transition-colors"
            >
              <span>Or view fixed menu</span>
              <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>

          <p className="hidden lg:block text-xs font-medium tracking-[0.04em] text-[#525B66] tabular-nums pb-1">
            ({WORKSHOP_INFO.established})
          </p>
        </div>
      </div>
    </section>
  );
}
