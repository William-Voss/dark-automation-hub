import type { Variants } from "framer-motion";

export const ease = [0.2, 0, 0, 1] as const;

export const fadeInUp = {
  initial: { opacity: 0, y: 12 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true } as const,
  transition: { duration: 0.5, ease: ease as unknown as number[] },
};

export const staggerDelay = (i: number) => ({
  ...fadeInUp.transition,
  delay: i * 0.08,
});
