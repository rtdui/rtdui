export type ThemeBaseSize = "xs" | "sm" | "md" | "lg" | "xl";
export type ThemeFontSize =
  ThemeBaseSize | "2xl" | "3xl" | "4xl" | "6xl" | "8xl" | "9xl";
export type ThemeSpacingSize = ThemeFontSize;
export type ThemeRadiusSize = ThemeBaseSize | "2xl" | "circle" | "none";
export type ThemeSize = ThemeBaseSize | (string & {}); // (string & {}) 语法防止TypeScript把字面量联合类型扩展为string类型, 从而同时拥有"预设值智能提示"与"自定义字符串输入"的双重能力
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

//#region 响应式相关

/** 响应式的实现方式: media = 媒介查询(sm…2xl), container = 容器查询(@3xs…@7xl), 断点均为 Tailwind 预定义 */
export type ResponsiveMode = "media" | "container";
/**
 * 所有响应式的断点名  
 * media 模式使用 Tailwind 预定义的媒介断点: `sm/md/lg/xl/2xl`，(其余键会被忽略)  
 * container 模式使用 Tailwind 预定义的容器断点: `@3xs…@7xl`
 */
export type ThemeBreakpoint =
  | "3xs"
  | "2xs"
  | "xs"
  | "sm"
  | "md"
  | "lg"
  | "xl"
  | "2xl"
  | "3xl"
  | "4xl"
  | "5xl"
  | "6xl"
  | "7xl";

/** Tailwind预定义的媒介查询断点名 */
export type ThemeMediaBreakpoint = "sm" | "md" | "lg" | "xl" | "2xl";

/** 响应式对象 */
export type ResponsiveValues<T> = { base: T } & Partial<
  Record<ThemeBreakpoint, T>
>;

/**
 * 响应式值  
 * 传原始值时作为基础值; 传对象时按断点覆盖(移动端优先, 后面的断点覆盖前面的)
 */
export type Responsive<T> =
  T | ({ base?: T } & Partial<Record<ThemeBreakpoint, T>>);

/** tailwind预定义的所有断点的常量数组 */
export const BREAKPOINTS: ThemeBreakpoint[] = [
  "3xs",
  "2xs",
  "xs",
  "sm",
  "md",
  "lg",
  "xl",
  "2xl",
  "3xl",
  "4xl",
  "5xl",
  "6xl",
  "7xl",
];

/** 媒介查询的断点常量数组, 与tailwind变体相同 */
export const MEDIA_BREAKPOINTS: ThemeBreakpoint[] = [
  "sm",
  "md",
  "lg",
  "xl",
  "2xl",
];

/** 容器查询的断点常量数组, tailwind变体需加上`@`前缀 */
export const CONTAINER_BREAKPOINTS = BREAKPOINTS;

/** 将传入的各种形式的值统一转换为响应式对象形式 */
export function resolveResponsive<T>(
  value: Responsive<T> | undefined,
  fallback: T,
): ResponsiveValues<T> {
  const isMap =
    typeof value === "object" &&
    value !== null &&
    ("base" in value || BREAKPOINTS.some((bp) => bp in value));

  const resolved: ResponsiveValues<T> = { base: fallback };

  if (isMap) {
    const map = value as { base?: T } & Partial<Record<ThemeBreakpoint, T>>;
    if (map.base !== undefined) {
      resolved.base = map.base;
    }
    for (const breakpoint of BREAKPOINTS) {
      const override = map[breakpoint];
      if (override !== undefined) {
        resolved[breakpoint] = override;
      }
    }
  } else if (value !== undefined) {
    resolved.base = value as T;
  }

  return resolved;
}

//#endregion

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
