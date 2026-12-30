import type { ComponentType } from "react";
import { Globe2, Zap, Video, ShieldCheck } from "lucide-react";
import { WHY_US } from "@/lib/data";
import SectionHeading from "./SectionHeading";

const ICONS: Record<string, ComponentType<{ className?: string }>> = {
  globe: Globe2,
  zap: Zap,
  video: Video,
  shield: ShieldCheck,
};

export default function WhyUs() {
  return (
    <section className="bg-white py-12 lg:py-16">
      <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
        <SectionHeading title="مميزات المؤسسة" />

        <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-4">
          {WHY_US.map((item) => {
            const Icon = ICONS[item.icon];
            return (
              <div
                key={item.title}
                className="card-elevate flex flex-col items-center gap-3 rounded-2xl border border-black/5 bg-brand-cream-100 px-3 py-5 text-center sm:px-4 sm:py-6"
              >
                <span className="ring-brand-gold-500/20 flex h-12 w-12 items-center justify-center rounded-full bg-brand-gold-500/15 text-brand-gold-600 ring-4 sm:h-14 sm:w-14">
                  <Icon className="h-6 w-6" />
                </span>
                <p className="text-sm font-extrabold leading-tight text-brand-green-900 sm:text-base">
                  {item.title}
                </p>
                <p className="text-xs leading-5 text-brand-green-900/70 sm:text-sm sm:leading-6">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
