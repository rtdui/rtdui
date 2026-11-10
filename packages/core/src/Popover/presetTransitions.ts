const popIn = (from: "top" | "bottom") => ({
  initial: {
    opacity: 0,
    transform: `scale(.9) translateY(${from === "bottom" ? "10px" : "-10px"})`,
  },
});

/** 所有预置的过渡效果 */
export const presetTransitions = {
  fade: {
    initial: { opacity: 0 },
  },
  scale: {
    initial: { opacity: 0, transform: "scale(0)" },
  },
  "scale-y": {
    initial: { opacity: 0, transform: "scaleY(0)" },
    common: { transformOrigin: "top" },
  },
  "scale-x": {
    initial: { opacity: 0, transform: "scaleX(0)" },
    common: { transformOrigin: "left" },
  },
  "skew-up": {
    initial: {
      opacity: 0,
      transform: "translateY(-20px) skew(-10deg, -5deg)",
    },
    common: { transformOrigin: "top" },
  },
  "skew-down": {
    initial: {
      opacity: 0,
      transform: "translateY(20px) skew(-10deg, -5deg)",
    },
    common: { transformOrigin: "bottom" },
  },
  "rotate-left": {
    initial: { opacity: 0, transform: "translateY(20px) rotate(-5deg)" },
    common: { transformOrigin: "bottom" },
  },
  "rotate-right": {
    initial: { opacity: 0, transform: "translateY(20px) rotate(5deg)" },
    common: { transformOrigin: "top" },
  },
  "slide-down": {
    initial: { opacity: 0, transform: "translateY(-100%)" },
    common: { transformOrigin: "top" },
  },
  "slide-up": {
    initial: { opacity: 0, transform: "translateY(100%)" },
    common: { transformOrigin: "bottom" },
  },
  "slide-left": {
    initial: { opacity: 0, transform: "translateX(100%)" },
    common: { transformOrigin: "left" },
  },
  "slide-right": {
    initial: { opacity: 0, transform: "translateX(-100%)" },
    common: { transformOrigin: "right" },
  },
  expand: {
    open: { opacity: 1, clipPath: "inset(0 0)" },
    initial: { opacity: 0, clipPath: "inset(50% 50%)" },
  },
  "expand-x": {
    open: { opacity: 1, clipPath: "inset(0 0)" },
    initial: { opacity: 0, clipPath: "inset(0 50%)" },
  },
  "expand-y": {
    open: { opacity: 1, clipPath: "inset(0 0)" },
    initial: { opacity: 0, clipPath: "inset(50% 0)" },
  },
  pop: {
    ...popIn("bottom"),
    common: { transformOrigin: "center center" },
  },
  "pop-bottom-left": {
    ...popIn("bottom"),
    common: { transformOrigin: "bottom left" },
  },
  "pop-bottom-right": {
    ...popIn("bottom"),
    common: { transformOrigin: "bottom right" },
  },
  "pop-top-left": {
    ...popIn("top"),
    common: { transformOrigin: "top left" },
  },
  "pop-top-right": {
    ...popIn("top"),
    common: { transformOrigin: "top right" },
  },
} as const;
