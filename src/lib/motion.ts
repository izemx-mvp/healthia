/** Shared motion presets (motion/react). */
export const easeOut = [0.22, 1, 0.36, 1] as const;

export const revealTransition = { duration: 0.6, ease: easeOut };

export const springDrawer = { type: "spring", stiffness: 380, damping: 38, mass: 0.9 } as const;

export const viewportOnce = { once: true, amount: 0.2 } as const;

export const STAGGER = 0.06;
