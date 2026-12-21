export const clamp = (v: number, min = 0, max = 1) => Math.min(max, Math.max(min, v));

/** False when the visitor's device asks for less animation (set in app/layout.tsx). */
export const motionOn = () => document.documentElement.classList.contains("motion");
