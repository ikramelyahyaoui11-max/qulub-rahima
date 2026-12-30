import { VOICES } from "@/lib/voices";
import VoicePlayer from "./VoicePlayer";
import SectionHeading from "./SectionHeading";

export default function CustomerVoices() {
  if (VOICES.length === 0) return null;

  return (
    <section id="voices" className="bg-brand-cream-100 py-12 lg:py-16">
      <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
        <SectionHeading title="اسمع عملاءنا بنفسك" subtitle="تسجيلات صوتية حقيقية من عملائنا" />

        <div className="mt-8 flex flex-wrap justify-center gap-4 sm:gap-5">
          {VOICES.map((voice, i) => (
            <VoicePlayer key={voice.src ?? i} voice={voice} />
          ))}
        </div>
      </div>
    </section>
  );
}
