import clsx from "clsx";
import type { ThemeBaseSize, ThemeSemanticColor } from "../theme.types";

export interface ButtonProps extends Omit<
  React.ComponentProps<"button">,
  "size"
> {
  color?: ThemeSemanticColor;
  /** 尺寸大小 */
  size?: ThemeBaseSize;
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
  /**
   * 这个属性有三个用途:
   * 1. 为了用在Input多态组件的as中, 使得Input的value属性能作为Button的内容(value的优先级低于children).
   * 2. 当button的type为"submit"时且有name特性, 这个值会递交给服务器。
   * 3. 当button所属的form是dialog元素的控制器时, button的type为"submit"时, 这个值会作为dialog的`returnValue`值。
   */
  value?: string;
}

// 默认导出forwardRef组件必须要有JSDoc注释, 否则会被文档生成器忽略
/** ref属性会转发至button元素 */
export function Button(props: ButtonProps) {
  const {
    type = "button",
    color = "default",
    size,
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
    value,
    ...other
  } = props;

  return (
    <button
      {...other}
      type={type}
      value={value}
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
          "btn-square": shape === "square",
          "btn-circle": shape === "circle",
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
    >
      {startIcon ??
        (loading && loadingPosition === "left" && (
          <span className="loading loading-spinner" />
        ))}
      {children ?? value}
      {endIcon ??
        (loading && loadingPosition === "right" && (
          <span className="loading loading-spinner" />
        ))}
    </button>
  );
}
