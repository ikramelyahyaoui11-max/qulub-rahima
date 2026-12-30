import { JOURNEY_STEPS } from "@/lib/data";
import SectionHeading from "./SectionHeading";

/** Four steps: stacked with a dashed line on phones, side by side on larger screens. */
export default function Journey() {
  return (
    <section id="journey" className="bg-white py-12 lg:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading title="رحلة ذبيحتك مع القلوب الرحيمة" />

        <ol className="mt-6 lg:mt-8 lg:grid lg:grid-cols-4 lg:gap-6">
          {JOURNEY_STEPS.map((item) => (
            <li
              key={item.step}
              className="group relative flex gap-4 pb-5 last:pb-0 lg:flex-col lg:items-center lg:gap-3 lg:pb-0 lg:text-center"
            >
              {/* Dashed line to the next step */}
              <span
                aria-hidden
                className="absolute bottom-0 right-[17px] top-9 border-r-2 border-dashed border-brand-green-700/40 group-last:hidden lg:bottom-auto lg:left-[calc(-50%+6px)] lg:right-[calc(50%+30px)] lg:top-[17px] lg:border-r-0 lg:border-t-2"
              />
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-green-700 text-base font-bold text-white">
                {item.step}
              </span>
              <div className="pt-1 text-right lg:pt-0 lg:text-center">
                <h3 className="text-base font-bold text-brand-green-900 lg:text-lg">{item.title}</h3>
                <p className="mt-1 text-sm leading-6 text-brand-green-900/65">{item.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
