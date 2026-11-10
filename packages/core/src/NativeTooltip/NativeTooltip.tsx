import clsx from "clsx";
import type { ThemeSemanticColor } from "../theme.types";
import { type Placement } from "@floating-ui/react";

export interface NativeTooltipProps {
  tip?: React.ReactNode;
  color?: ThemeSemanticColor;
  /** 气泡提示的显示位置 */
  placement?: Placement;
  className?: string;
  children: React.ReactNode;
}

/** 原生Tooltip使用纯CSS实现, 局限性是会被祖先元素所遮挡 */
export function NativeTooltip(props: NativeTooltipProps) {
  const {
    tip,
    color = "neutral",
    placement = "top",
    className,
    children,
    ...other
  } = props;

  return (
    <div
      className={clsx(
        "tooltip",
        {
          "tooltip-primary": color === "primary",
          "tooltip-secondary": color === "secondary",
          "tooltip-accent": color === "accent",
          "tooltip-info": color === "info",
          "tooltip-success": color === "success",
          "tooltip-warning": color === "warning",
          "tooltip-error": color === "error",

          "tooltip-top": placement === "top",
          "tooltip-top tooltip-start": placement === "top-start",
          "tooltip-top tooltip-end": placement === "top-end",
          "tooltip-right": placement === "right",
          "tooltip-right tooltip-start": placement === "right-start",
          "tooltip-right tooltip-end": placement === "right-end",
          "tooltip-bottom": placement === "bottom",
          "tooltip-bottom tooltip-start": placement === "bottom-start",
          "tooltip-bottom tooltip-end": placement === "bottom-end",
          "tooltip-left": placement === "left",
          "tooltip-left tooltip-start": placement === "left-start",
          "tooltip-left tooltip-end": placement === "left-end",
        },
        className,
      )}
      {...other}
    >
      <div className="tooltip-content">{tip}</div>
      {children}
    </div>
  );
}
