"use client";

import { useRef, useState } from "react";
import { Mic, Pause, Play } from "lucide-react";
import type { Voice } from "@/lib/voices";

/** The recording being played, so that starting one stops the other. */
let playingAudio: HTMLAudioElement | null = null;

function formatTime(seconds: number) {
  const s = Math.round(seconds);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

export default function VoicePlayer({ voice }: { voice: Voice }) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const progress = voice.duration > 0 ? time / voice.duration : 0;

  const toggle = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) audio.play().catch(() => {});
    else audio.pause();
  };

  return (
    <div className="card-elevate w-full rounded-2xl sm:w-[calc(50%-0.625rem)] lg:w-[calc(33.333%-0.875rem)] border border-black/5 bg-white p-4 shadow-sm sm:p-5">
      <div className="flex items-center gap-3">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-green-800/10 text-brand-green-800">
          <Mic className="h-5 w-5" />
        </span>
        <p className="text-right text-sm font-bold text-brand-green-900">{voice.name}</p>
      </div>

      <div dir="ltr" className="mt-4 flex items-center gap-3 rounded-2xl bg-brand-cream-100 p-3">
        <button
          type="button"
          onClick={toggle}
          aria-label={playing ? `إيقاف ${voice.name}` : `تشغيل ${voice.name}`}
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand-green-700 text-white shadow-md transition hover:scale-105"
        >
          {playing ? <Pause className="h-5 w-5 fill-white" /> : <Play className="h-5 w-5 translate-x-0.5 fill-white" />}
        </button>

        <div className="min-w-0 flex-1">
          <div className="relative flex h-10 items-center gap-[2px] rounded has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-brand-gold-500">
            {voice.peaks.map((peak, i) => (
              <span
                key={i}
                className={`min-w-0 flex-1 rounded-full ${
                  progress > 0 && i / voice.peaks.length <= progress ? "bg-brand-gold-500" : "bg-brand-green-700/30"
                }`}
                style={{ height: `${Math.round(Math.max(0.12, peak) * 100)}%` }}
              />
            ))}
            <input
              type="range"
              min={0}
              max={voice.duration}
              step={0.1}
              value={time}
              onChange={(e) => {
                const next = Number(e.target.value);
                if (audioRef.current) audioRef.current.currentTime = next;
                setTime(next);
              }}
              aria-label={`موضع التشغيل: ${voice.name}`}
              className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
            />
          </div>
          <p className="mt-1 text-left text-xs tabular-nums text-brand-green-900/60">
            {formatTime(time > 0 ? time : voice.duration)}
          </p>
        </div>
      </div>

      <audio
        ref={audioRef}
        src={voice.src}
        preload="metadata"
        onPlay={(e) => {
          if (playingAudio !== e.currentTarget) playingAudio?.pause();
          playingAudio = e.currentTarget;
          setPlaying(true);
        }}
        onPause={() => setPlaying(false)}
        onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
        onEnded={() => setTime(0)}
      />
    </div>
  );
}
