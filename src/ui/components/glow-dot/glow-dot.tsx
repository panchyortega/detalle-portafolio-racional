export function GlowDot() {
  return (
    <span aria-hidden className="relative flex size-2 shrink-0 items-center justify-center">
      <span className="absolute size-7 rounded-full bg-[radial-gradient(closest-side,rgb(118_139_154/1)_0%,rgb(118_139_154/0.6)_25%,rgb(118_139_154/0.2)_55%,transparent_100%)] opacity-50 motion-safe:animate-glow-dot-halo" />
      <span className="relative size-2 rounded-full bg-content-primary motion-safe:animate-glow-dot-pulse" />
    </span>
  );
}
