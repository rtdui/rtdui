export type ThemeBaseSize = "xs" | "sm" | "md" | "lg" | "xl";
export type ThemeSize = ThemeBaseSize | (string & {}); // (string & {}) 语法防止TypeScript把字面量联合类型扩展为string类型, 从而同时拥有"预设值智能提示"与"自定义字符串输入"的双重能力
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
