/** A real GRC360 screen, in the theme the visitor is using. Files live in public/screens. */
export type ScreenName = "command-center" | "risks" | "approvals" | "controls" | "vendors" | "compliance" | "policies";

export function Screenshot({ name, alt, className = "", priority = false }: { name: ScreenName; alt: string; className?: string; priority?: boolean }) {
  const common = { width: 1920, height: 1147, loading: priority ? ("eager" as const) : ("lazy" as const), decoding: "async" as const };
  return (
    <div className={`shot ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`/screens/${name}-light.jpg`} alt={alt} {...common} className="block h-auto w-full dark:hidden" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`/screens/${name}-dark.jpg`} alt="" aria-hidden {...common} className="hidden h-auto w-full dark:block" />
    </div>
  );
}
