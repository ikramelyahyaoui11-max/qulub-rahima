import Image from "next/image";

type LogoProps = {
  variant?: "dark" | "light";
  className?: string;
};

export default function Logo({ variant = "dark", className = "" }: LogoProps) {
  const textColor = variant === "light" ? "text-white" : "text-brand-green-900";
  const subColor = variant === "light" ? "text-white/70" : "text-brand-green-700/70";

  return (
    <div className={`flex items-center gap-2 sm:gap-2.5 ${className}`}>
      <span
        className={`flex h-9 w-9 shrink-0 min-[360px]:h-11 min-[360px]:w-11 items-center justify-center rounded-full ${
          variant === "light" ? "bg-white/95 p-1.5" : ""
        }`}
      >
        <Image
          src="/logo-mark-green.png"
          alt="شعار القلوب الرحيمة"
          width={48}
          height={48}
          className="h-full w-full object-contain"
          priority
        />
      </span>
      <div className="flex flex-col whitespace-nowrap leading-tight">
        <span className={`text-sm font-extrabold min-[360px]:text-base min-[380px]:text-lg ${textColor}`}>القلوب الرحيمة</span>
        <span className={`text-[10px] font-medium max-[359px]:hidden min-[380px]:text-[11px] ${subColor}`}>لتنفيذ المشروعات بأفريقيا</span>
      </div>
    </div>
  );
}
