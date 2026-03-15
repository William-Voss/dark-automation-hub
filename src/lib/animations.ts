export const fadeInUp = {
  initial: { opacity: 0, y: 12 } as const,
  whileInView: { opacity: 1, y: 0 } as const,
  viewport: { once: true } as const,
  transition: { duration: 0.5, ease: "easeOut" as const },
};

export const staggerDelay = (i: number, base = 0.08) => ({
  duration: 0.5,
  ease: "easeOut" as const,
  delay: i * base,
});
