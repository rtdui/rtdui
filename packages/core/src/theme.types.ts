export type ThemeBaseSize = "xs" | "sm" | "md" | "lg" | "xl"; // button, badge, kbd, table, dock, menu, tabs, loading, radio, checkbox, toggle, input, textarea, select, fileinput, range, rating
export type ThemeSize = ThemeBaseSize | (string & {}); // (string & {}) 语法防止 TypeScript 把字面量联合类型扩展为 string, 从而保留下字面量提示。
export type ThemeRadius = ThemeBaseSize | "circle" | (string & {});
export type ThemeShadow = ThemeBaseSize | "2xl";
export type ThemeSemanticColor =
  | "primary"
  | "secondary"
  | "accent"
  | "info"
  | "success"
  | "warning"
  | "error"
  | "neutral";
export type ThemeColor =
  ThemeSemanticColor | "base1" | "base2" | "base3" | (string & {});

export type ThemeBreakpoint = ThemeBaseSize | "base" | "2xl" | (string & {});

export type ThemeMask =
  | "squircle"
  | "heart"
  | "hexagon"
  | "hexagon-2"
  | "decagon"
  | "pentagon"
  | "diamond"
  | "square"
  | "circle"
  | "star"
  | "star-2"
  | "triangle"
  | "triangle-2"
  | "triangle-3"
  | "triangle-4";
