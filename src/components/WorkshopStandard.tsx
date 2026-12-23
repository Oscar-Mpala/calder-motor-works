import { STANDARD_PILLARS, WORKSHOP_STATS } from '../data/workshopData';

export function WorkshopStandard() {
  return (
    <section
      id="standard"
      className="scroll-mt-24 bg-[#121417] text-[#F4F6F8] py-16 md:py-24"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left column */}
          <div className="lg:col-span-6">
            <h2 className="text-3xl md:text-4xl font-semibold tracking-[-0.03em] text-[#F4F6F8] [text-wrap:balance]">
              No surprises when you collect the keys.
            </h2>
            <p className="mt-3.5 text-sm sm:text-base leading-relaxed text-[#9BA3AE] max-w-lg tracking-[0.005em]">
              Every vehicle that rolls into our Msasa bays follows the same transparent workflow.
              You know the price beforehand, approve any findings directly, and leave with proof of
              every item fitted.
            </p>

            <ol className="mt-7 border-b border-[#252A31]">
              {STANDARD_PILLARS.map((pillar) => (
                <li
                  key={pillar.number}
                  className="border-t border-[#252A31] py-4 sm:py-5 grid grid-cols-12 gap-3 sm:gap-4 items-start"
                >
                  <span className="col-span-2 sm:col-span-1 font-display text-sm font-semibold text-[#3B82F6] tabular-nums pt-0.5">
                    {pillar.number}
                  </span>
                  <div className="col-span-10 sm:col-span-11">
                    <h3 className="text-base sm:text-[17px] font-semibold text-[#F4F6F8] leading-snug">
                      {pillar.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-[#9BA3AE] tracking-[0.005em]">
                      {pillar.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          {/* Right column */}
          <div className="lg:col-span-6">
            <div className="rounded-2xl overflow-hidden border border-[#252A31] bg-[#181B20] aspect-[4/3]">
              <img
                src="/images/standard-workshop.webp"
                alt="Precision torque wrench alongside a machined ventilated brake disc and metric sockets on a matte charcoal workbench"
                loading="lazy"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>

            <dl className="mt-5 pt-5 border-t border-[#252A31] grid grid-cols-3 gap-4 tabular-nums">
              {WORKSHOP_STATS.map((stat) => (
                <div key={stat.value}>
                  <dt className="font-display text-lg sm:text-2xl font-semibold tracking-[-0.02em] text-[#F4F6F8]">
                    {stat.value}
                  </dt>
                  <dd className="mt-1 text-xs sm:text-sm text-[#9BA3AE]">{stat.label}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
