export function getParticleCount(): number {
  if (typeof window === "undefined") {
    return 3000;
  }

  const width = window.innerWidth;

  if (width >= 1024) return 6000;
  if (width >= 640) return 3000;
  return 1200;
}