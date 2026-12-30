export default function SectionHeading({
  title,
  subtitle,
  light = false,
}: {
  title: string;
  subtitle?: string;
  /** White text, for dark green sections. */
  light?: boolean;
}) {
  return (
    <div className="text-center">
      <h2 className={`text-2xl font-extrabold !leading-[1.4] sm:text-3xl lg:text-4xl ${light ? "text-white" : "text-brand-green-900"}`}>
        {title}
      </h2>
      <div className="mx-auto mt-3 h-1 w-14 rounded-full bg-brand-gold-500" />
      {subtitle && (
        <p
          className={`mx-auto mt-3 max-w-2xl text-sm leading-7 sm:text-base ${
            light ? "text-white/75" : "text-brand-green-900/70"
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
