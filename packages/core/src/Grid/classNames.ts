import {
  CONTAINER_BREAKPOINTS,
  MEDIA_BREAKPOINTS,
  type ResponsiveMode,
  type ThemeBreakpoint,
} from "../theme.types";

/** 当前模式实际生效的断点集合 */
export function activeBreakpoints(mode: ResponsiveMode): ThemeBreakpoint[] {
  return mode === "media" ? MEDIA_BREAKPOINTS : CONTAINER_BREAKPOINTS;
}

/** 断点对应的变体前缀，container 模式在 theme 名前加 @ */
export function variantPrefix(bp: string, mode: ResponsiveMode): string {
  return mode === "media" ? `${bp}:` : `@${bp}:`;
}

/** 拼接自定义属性名，例如 varName("col-span", "sm") -> "--rg-col-span-sm" */
export function varName(prop: string, suffix: string): string {
  return `--rg-${prop}${suffix ? `-${suffix}` : ""}`;
}

/** 栅格列数（非响应式，直接走内联 --rg-cols）：grid-cols-[repeat(var(--rg-cols),minmax(0,1fr))] */
export const GRID_COLS = "grid-cols-[repeat(var(--rg-cols),minmax(0,1fr))]";

/**
 * 数字 span：自动布局填充，宽度 = span var(--rg-col-span-<bp>)。
 */
export const SPAN_FLOW: Record<string, string> = {
  "": "col-[span_var(--rg-col-span)]",
  "sm:": "sm:col-[span_var(--rg-col-span-sm)]",
  "md:": "md:col-[span_var(--rg-col-span-md)]",
  "lg:": "lg:col-[span_var(--rg-col-span-lg)]",
  "xl:": "xl:col-[span_var(--rg-col-span-xl)]",
  "2xl:": "2xl:col-[span_var(--rg-col-span-2xl)]",
  "@3xs:": "@3xs:col-[span_var(--rg-col-span-3xs)]",
  "@2xs:": "@2xs:col-[span_var(--rg-col-span-2xs)]",
  "@xs:": "@xs:col-[span_var(--rg-col-span-xs)]",
  "@sm:": "@sm:col-[span_var(--rg-col-span-sm)]",
  "@md:": "@md:col-[span_var(--rg-col-span-md)]",
  "@lg:": "@lg:col-[span_var(--rg-col-span-lg)]",
  "@xl:": "@xl:col-[span_var(--rg-col-span-xl)]",
  "@2xl:": "@2xl:col-[span_var(--rg-col-span-2xl)]",
  "@3xl:": "@3xl:col-[span_var(--rg-col-span-3xl)]",
  "@4xl:": "@4xl:col-[span_var(--rg-col-span-4xl)]",
  "@5xl:": "@5xl:col-[span_var(--rg-col-span-5xl)]",
  "@6xl:": "@6xl:col-[span_var(--rg-col-span-6xl)]",
  "@7xl:": "@7xl:col-[span_var(--rg-col-span-7xl)]",
};

/** 列间距：gap-x-<值>（spacing 为 0.25rem） */
export const COL_GAP: Record<string, string> = {
  "": "gap-x-[calc(var(--rg-col-gap)_*_var(--spacing))]",
  "sm:": "sm:gap-x-[calc(var(--rg-col-gap-sm)_*_var(--spacing))]",
  "md:": "md:gap-x-[calc(var(--rg-col-gap-md)_*_var(--spacing))]",
  "lg:": "lg:gap-x-[calc(var(--rg-col-gap-lg)_*_var(--spacing))]",
  "xl:": "xl:gap-x-[calc(var(--rg-col-gap-xl)_*_var(--spacing))]",
  "2xl:": "2xl:gap-x-[calc(var(--rg-col-gap-2xl)_*_var(--spacing))]",
  "@3xs:": "@3xs:gap-x-[calc(var(--rg-col-gap-3xs)_*_var(--spacing))]",
  "@2xs:": "@2xs:gap-x-[calc(var(--rg-col-gap-2xs)_*_var(--spacing))]",
  "@xs:": "@xs:gap-x-[calc(var(--rg-col-gap-xs)_*_var(--spacing))]",
  "@sm:": "@sm:gap-x-[calc(var(--rg-col-gap-sm)_*_var(--spacing))]",
  "@md:": "@md:gap-x-[calc(var(--rg-col-gap-md)_*_var(--spacing))]",
  "@lg:": "@lg:gap-x-[calc(var(--rg-col-gap-lg)_*_var(--spacing))]",
  "@xl:": "@xl:gap-x-[calc(var(--rg-col-gap-xl)_*_var(--spacing))]",
  "@2xl:": "@2xl:gap-x-[calc(var(--rg-col-gap-2xl)_*_var(--spacing))]",
  "@3xl:": "@3xl:gap-x-[calc(var(--rg-col-gap-3xl)_*_var(--spacing))]",
  "@4xl:": "@4xl:gap-x-[calc(var(--rg-col-gap-4xl)_*_var(--spacing))]",
  "@5xl:": "@5xl:gap-x-[calc(var(--rg-col-gap-5xl)_*_var(--spacing))]",
  "@6xl:": "@6xl:gap-x-[calc(var(--rg-col-gap-6xl)_*_var(--spacing))]",
  "@7xl:": "@7xl:gap-x-[calc(var(--rg-col-gap-7xl)_*_var(--spacing))]",
};

/** 行间距：gap-y-<值>（spacing 为 0.25rem） */
export const ROW_GAP: Record<string, string> = {
  "": "gap-y-[calc(var(--rg-row-gap)_*_var(--spacing))]",
  "sm:": "sm:gap-y-[calc(var(--rg-row-gap-sm)_*_var(--spacing))]",
  "md:": "md:gap-y-[calc(var(--rg-row-gap-md)_*_var(--spacing))]",
  "lg:": "lg:gap-y-[calc(var(--rg-row-gap-lg)_*_var(--spacing))]",
  "xl:": "xl:gap-y-[calc(var(--rg-row-gap-xl)_*_var(--spacing))]",
  "2xl:": "2xl:gap-y-[calc(var(--rg-row-gap-2xl)_*_var(--spacing))]",
  "@3xs:": "@3xs:gap-y-[calc(var(--rg-row-gap-3xs)_*_var(--spacing))]",
  "@2xs:": "@2xs:gap-y-[calc(var(--rg-row-gap-2xs)_*_var(--spacing))]",
  "@xs:": "@xs:gap-y-[calc(var(--rg-row-gap-xs)_*_var(--spacing))]",
  "@sm:": "@sm:gap-y-[calc(var(--rg-row-gap-sm)_*_var(--spacing))]",
  "@md:": "@md:gap-y-[calc(var(--rg-row-gap-md)_*_var(--spacing))]",
  "@lg:": "@lg:gap-y-[calc(var(--rg-row-gap-lg)_*_var(--spacing))]",
  "@xl:": "@xl:gap-y-[calc(var(--rg-row-gap-xl)_*_var(--spacing))]",
  "@2xl:": "@2xl:gap-y-[calc(var(--rg-row-gap-2xl)_*_var(--spacing))]",
  "@3xl:": "@3xl:gap-y-[calc(var(--rg-row-gap-3xl)_*_var(--spacing))]",
  "@4xl:": "@4xl:gap-y-[calc(var(--rg-row-gap-4xl)_*_var(--spacing))]",
  "@5xl:": "@5xl:gap-y-[calc(var(--rg-row-gap-5xl)_*_var(--spacing))]",
  "@6xl:": "@6xl:gap-y-[calc(var(--rg-row-gap-6xl)_*_var(--spacing))]",
  "@7xl:": "@7xl:gap-y-[calc(var(--rg-row-gap-7xl)_*_var(--spacing))]",
};

/** 容器查询容器：作为栅格元素的祖先包装元素(因为容器查询不能作用于容器自身) */
export const CONTAINER = "@container";
