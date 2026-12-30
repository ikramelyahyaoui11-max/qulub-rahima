import type { ComponentType } from "react";
import { Scroll, HeartHandshake, Baby, Beef } from "lucide-react";
import { SERVICES } from "@/lib/data";
import SectionHeading from "./SectionHeading";

const ICONS: Record<string, ComponentType<{ className?: string }>> = {
  scroll: Scroll,
  hands: HeartHandshake,
  baby: Baby,
  sheep: Beef,
};

export default function Services() {
  return (
    <section id="services" className="bg-brand-cream-100 py-12 lg:py-16">
      <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
        <SectionHeading title="خدماتنا" subtitle="اختر نوع المناسبة ومستوى التنفيذ والتوثيق" />

        <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {SERVICES.map((service) => {
            const Icon = ICONS[service.icon];
            return (
              <div
                key={service.id}
                className="card-elevate flex flex-col items-center gap-3 rounded-2xl border border-black/5 bg-white px-3 py-6 sm:py-8 shadow-sm"
              >
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-green-700 to-brand-green-900 text-white shadow-sm">
                  <Icon className="h-6 w-6" />
                </span>
                <p className="text-base font-extrabold text-brand-green-900">{service.name}</p>
                <p className="text-xs text-brand-green-900/60">{service.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
