import type {
  ThemeBaseSize,
  ThemeFontSize,
  ThemeRadiusSize,
  ThemeSpacingSize,
} from "../theme.types";

/** 根据主题语义尺寸获取匹配的Icon的`size`属性值 */
export function getIconSize(size: ThemeBaseSize, base = 20) {
  switch (size) {
    case "xs":
      return base - 8;
    case "sm":
      return base - 4;
    case "md":
      return base;
    case "lg":
      return base + 4;
    case "xl":
      return base + 8;
    default:
      return size ?? 24;
  }
}

/**
 * 根据主题字体尺寸所对应的值
 * 此映射值匹配到TailwindCSS中的主题变量, 以便全局修改TailwindCSS的主题时自动同步。
 */
export function getFontSize(size: ThemeFontSize) {
  switch (size) {
    case "xs":
      return "var(--text-xs)";
    case "sm":
      return "var(--text-sm)";
    case "md":
      return "var(--text-base)";
    case "lg":
      return "var(--text-lg)";
    case "xl":
      return "var(--text-xl)";
    case "2xl":
      return "var(--text-2xl)";
    case "3xl":
      return "var(--text-3xl)";
    case "4xl":
      return "var(--text-4xl)";
    case "6xl":
      return "var(--text-6xl)";
    case "8xl":
      return "var(--text-8xl)";
    case "9xl":
      return "var(--text-9xl)";
    default:
      return ""; // 应为css的var函数指定缺省值, 如: var(--xxx, 0)
  }
}

export function getLineHeight(size: ThemeFontSize) {
  switch (size) {
    case "xs":
      return "var(--text-xs--line-height)";
    case "sm":
      return "var(--text-sm--line-height)";
    case "md":
      return "var(--text-base--line-height)";
    case "lg":
      return "var(--text-lg--line-height)";
    case "xl":
      return "var(--text-xl--line-height)";
    case "2xl":
      return "var(--text-2xl--line-height)";
    case "3xl":
      return "var(--text-3xl--line-height)";
    case "4xl":
      return "var(--text-4xl--line-height)";
    case "6xl":
      return "var(--text-6xl--line-height)";
    case "8xl":
      return "var(--text-8xl--line-height)";
    case "9xl":
      return "var(--text-9xl--line-height)";
    default:
      return ""; // 应为css的var函数指定缺省值, 如: var(--xxx, 0)
  }
}

/**
 * 根据主题空白尺寸所对应的值, 通常用于padding
 * 此映射值是TailwindCSS中的主题变量的倍数, 以便全局修改TailwindCSS的主题时自动同步。
 */
export function getSpacingSize(size: ThemeSpacingSize) {
  switch (size) {
    case "xs":
      return "var(--spacing)"; // 0.25rem == 4px
    case "sm":
      return "calc(var(--spacing) * 2)";
    case "md":
      return "calc(var(--spacing) * 4)";
    case "lg":
      return "calc(var(--spacing) * 6)";
    case "xl":
      return "calc(var(--spacing) * 8)";
    case "2xl":
      return "calc(var(--spacing) * 10)";
    case "3xl":
      return "calc(var(--spacing) * 12)";
    case "4xl":
      return "calc(var(--spacing) * 14)";
    case "6xl":
      return "calc(var(--spacing) * 16)";
    case "8xl":
      return "calc(var(--spacing) * 18)";
    case "9xl":
      return "calc(var(--spacing) * 20)";
    default:
      return ""; // 应为css的var函数指定缺省值, 如: var(--xxx, 0)
  }
}

/**
 * 根据主题空白尺寸所对应的值, 通常用于padding
 * 此映射值是TailwindCSS中的主题变量的倍数, 以便全局修改TailwindCSS的主题时自动同步。
 */
export function getRadiusSize(size: ThemeRadiusSize) {
  switch (size) {
    case "xs":
      return "calc(var(--radius-sm) / 2)";
    case "sm":
      return "var(--radius-sm)"; // 0.25rem == 4px
    case "md":
      return "var(--radius-md)";
    case "lg":
      return "var(--radius-lg)";
    case "xl":
      return "var(--radius-xl)";
    case "2xl":
      return "var(--radius-2xl)";
    case "circle":
      return "9999rem";
    case "none":
    default:
      return ""; // 应为css的var函数指定缺省值, 如: var(--xxx, 0)
  }
}

/**
 * 将主题尺寸降一级
 * @example
 * reduceSize("md"); // 结果: "sm"
 * reduceSize("md", 2); // 结果: "xs"
 */
export function reduceSize(size: ThemeFontSize, lower: number = 1) {
  const SIZES: ThemeFontSize[] = [
    "xs",
    "sm",
    "md",
    "lg",
    "xl",
    "2xl",
    "3xl",
    "4xl",
    "6xl",
    "8xl",
    "9xl",
  ];

  const index = SIZES.indexOf(size);

  if (index - lower >= 0) {
    return SIZES[index - lower];
  } else {
    return size;
  }
}
