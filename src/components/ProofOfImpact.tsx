"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Play } from "lucide-react";
import { PROOF_MEDIA, type ProofMediaItem } from "@/lib/gallery";
import SectionHeading from "./SectionHeading";

const AUTOPLAY_MS = 4000;

function VideoSlide({
  item,
  onPlayingChange,
}: {
  item: Extract<ProofMediaItem, { type: "video" }>;
  onPlayingChange: (playing: boolean) => void;
}) {
  const [started, setStarted] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (started) videoRef.current?.play().catch(() => {});
  }, [started]);

  return (
    <div className="relative h-full w-full shrink-0 overflow-hidden bg-brand-green-950">
      <video
        ref={videoRef}
        src={started ? item.src : undefined}
        poster={item.poster}
        controls={started}
        preload="none"
        playsInline
        onPlay={() => onPlayingChange(true)}
        onPause={() => onPlayingChange(false)}
        className={`h-full w-full ${started ? "object-contain" : "object-cover"}`}
      />
      {!started && (
        <button
          type="button"
          onClick={() => setStarted(true)}
          className="absolute inset-0 flex items-end justify-center pb-3 transition-colors hover:bg-black/15"
          aria-label={`تشغيل ${item.caption}`}
        >
          <span className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-white/90 bg-brand-green-900/75 text-white transition-transform hover:scale-105">
            <Play className="h-5 w-5 translate-x-[-2px] fill-white" />
          </span>
        </button>
      )}
    </div>
  );
}

function PhotoSlide({ item }: { item: Extract<ProofMediaItem, { type: "photo" }> }) {
  return (
    <div className="relative h-full w-full shrink-0 overflow-hidden bg-brand-green-950">
      <Image src={item.src} alt={item.alt} fill sizes="(min-width: 1024px) 500px, 80vw" className="object-cover" />
    </div>
  );
}

function Slide({
  item,
  onPlayingChange,
}: {
  item: ProofMediaItem;
  onPlayingChange: (playing: boolean) => void;
}) {
  return item.type === "video" ? (
    <VideoSlide item={item} onPlayingChange={onPlayingChange} />
  ) : (
    <PhotoSlide item={item} />
  );
}

export default function ProofOfImpact() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [playingCount, setPlayingCount] = useState(0);
  const [step, setStep] = useState(0);
  const [visible, setVisible] = useState(1);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const touchStartX = useRef(0);
  const count = PROOF_MEDIA.length;

  useEffect(() => {
    function measure() {
      const viewport = viewportRef.current;
      const tile = trackRef.current?.firstElementChild as HTMLElement | null;
      if (!viewport || !tile) return;
      const gap = parseFloat(getComputedStyle(trackRef.current!).columnGap || "0");
      const tileStep = tile.getBoundingClientRect().width + gap;
      setStep(tileStep);
      setVisible(Math.max(1, Math.round(viewport.clientWidth / tileStep)));
    }
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  const maxIndex = Math.max(0, count - visible);
  const goNext = () => setIndex((i) => (i >= maxIndex ? 0 : i + 1));
  const goPrev = () => setIndex((i) => (i <= 0 ? maxIndex : i - 1));

  useEffect(() => {
    if (paused || playingCount > 0) return;
    const id = setInterval(goNext, AUTOPLAY_MS);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [paused, playingCount, maxIndex]);

  return (
    <section id="proof" className="bg-brand-green-900 px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <div className="mx-auto max-w-7xl rounded-3xl text-center sm:bg-brand-green-800/60 sm:p-10">
        <SectionHeading
          title="توثيق ميداني من أرض الواقع"
          subtitle="صور وفيديوهات حقيقية من رحلة الذبيحة والوجبات من التنفيذ حتى وصولها للمستفيدين"
          light
        />

        <div
          ref={viewportRef}
          className="relative mt-6 h-72 touch-pan-y overflow-hidden rounded-2xl sm:h-72 lg:h-80"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onTouchStart={(e) => {
            touchStartX.current = e.touches[0].clientX;
          }}
          onTouchEnd={(e) => {
            const moved = e.changedTouches[0].clientX - touchStartX.current;
            if (moved > 40) goNext();
            else if (moved < -40) goPrev();
          }}
        >
          <div
            ref={trackRef}
            className="flex h-full gap-3 transition-transform duration-500 ease-out"
            style={{ transform: `translateX(${index * step}px)` }}
          >
            {PROOF_MEDIA.map((item, i) => (
              <div key={`${item.src}-${i}`} className="h-full w-[78%] shrink-0 sm:w-[46%] lg:w-[24%]">
                <Slide
                  item={item}
                  onPlayingChange={(playing) => setPlayingCount((n) => Math.max(0, n + (playing ? 1 : -1)))}
                />
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={goNext}
            aria-label="التالي"
            className="absolute left-3 bottom-3 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-brand-gold-500 text-white shadow-lg transition-transform hover:scale-105 sm:bottom-auto sm:top-1/2 sm:h-12 sm:w-12 sm:-translate-y-1/2"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>
          <button
            type="button"
            onClick={goPrev}
            aria-label="السابق"
            className="absolute right-3 bottom-3 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white/85 text-brand-green-900 shadow-lg backdrop-blur-sm transition-transform hover:scale-105 sm:bottom-auto sm:top-1/2 sm:h-12 sm:w-12 sm:-translate-y-1/2"
          >
            <ChevronRight className="h-6 w-6" />
          </button>
        </div>
      </div>
    </section>
  );
}
