import clsx from "clsx";
import type { ThemeBaseSize, ThemeSemanticColor } from "../theme.types";

export interface ButtonProps extends Omit<
  React.ComponentProps<"button">,
  "size"
> {
  color?: ThemeSemanticColor;
  /** 尺寸大小 */
  size?: ThemeBaseSize;
  /**
   * 矩形或圆形, 用于单字符或图标
   * @deprecated 使用shape替代
   */
  sharp?: "square" | "circle";
  /** 矩形或圆形, 用于单字符或图标 */
  shape?: "square" | "circle";
  /** 加宽 */
  wide?: boolean;
  /** full width, 优先级高于wide */
  fullWidth?: boolean;
  /** 左侧图标元素 */
  startIcon?: React.ReactNode;
  /** 右侧图标元素 */
  endIcon?: React.ReactNode;
  /** 是否在左侧显示加载动画图标 */
  loading?: boolean;
  /** 加载动画图标的显示位置
   * @default "left"
   */
  loadingPosition?: "left" | "right";
  /** 无点击动画, v5不再有效果
   * @deprecated
   */
  noAnimation?: boolean;
  /** link样式, 优先级高于 glass, ghost, outline, dash, soft */
  link?: boolean;
  /** 无边框和背景的样式 */
  ghost?: boolean;
  /** 毛玻璃效果的样式,需要有背景才有效果, 优先级高于 outline, dash, soft */
  glass?: boolean;
  /** 边框样式 */
  outline?: boolean;
  /** 虚框样式 */
  dash?: boolean;
  /** soft样式 */
  soft?: boolean;
}

// 默认导出forwardRef组件必须要有JSDoc注释, 否则会被文档生成器忽略
/** ref属性会转发至button元素 */
export function Button(props: ButtonProps) {
  const {
    ref,
    color = "default",
    size,
    sharp,
    shape,
    ghost,
    link,
    glass,
    wide,
    fullWidth,
    soft,
    dash,
    outline,
    startIcon,
    endIcon,
    loading,
    loadingPosition = "left",
    disabled,
    className,
    children,
    ...other
  } = props;

  const shapeProp = shape ?? sharp;

  return (
    <button
      ref={ref}
      type="button"
      className={clsx(
        "btn",
        {
          "btn-primary": color === "primary",
          "btn-secondary": color === "secondary",
          "btn-accent": color === "accent",
          "btn-info": color === "info",
          "btn-success": color === "success",
          "btn-warning": color === "warning",
          "btn-error": color === "error",
          "btn-neutral": color === "neutral",

          "btn-xs": size === "xs",
          "btn-sm": size === "sm",
          "btn-md": size === "md",
          "btn-lg": size === "lg",
          "btn-xl": size === "xl",

          /****** Modifiers ******/
          "btn-square": shapeProp === "square",
          "btn-circle": shapeProp === "circle",
          "btn-wide": wide,
          "btn-block": fullWidth,

          /****** Styles ******/
          "btn-outline": outline,
          "btn-dash": dash,
          "btn-soft": soft,
          "btn-ghost": ghost,
          "btn-link": link,

          /****** Behaviors ******/
          "btn-disabled": disabled,

          /****** Miscs ******/
          glass: glass && !link,
        },
        className,
      )}
      disabled={disabled}
      {...other}
    >
      {startIcon ??
        (loading && loadingPosition === "left" && (
          <span className="loading loading-spinner" />
        ))}
      {children}
      {endIcon ??
        (loading && loadingPosition === "right" && (
          <span className="loading loading-spinner" />
        ))}
    </button>
  );
}
