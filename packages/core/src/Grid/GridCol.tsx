import type { CSSProperties } from "react";
import { clsx } from "clsx";
import { clamp } from "../utils";
import {
  activeBreakpoints,
  SPAN_FLOW,
  varName,
  variantPrefix,
} from "./classNames";
import { useGridContext } from "./context";
import { resolveResponsive, type Responsive } from "../theme.types";

export interface GridColProps extends React.ComponentProps<"div"> {
  /**
   * 占用列数（响应式），1-12，默认 12。
   */
  span?: Responsive<number>;
}

/**
 * 栅格列。宽度由公式 class 计算，具体取值来自内联样式自定义属性。
 */
export function GridCol(props: GridColProps) {
  const { span = 12, className, style, children, ...other } = props;

  const mode = useGridContext();

  const spanValues = resolveResponsive(span, 12) as Record<string, number>;

  const cssVars: Record<string, string | number> = {};
  const classes: string[] = [];

  // base 必带；其余断点仅在 span 出现时才带
  const active = activeBreakpoints(mode);
  const bps = ["base", ...active.filter((bp) => spanValues[bp] !== undefined)];

  for (const bp of bps) {
    const isBase = bp === "base";
    const prefix = isBase ? "" : variantPrefix(bp, mode);
    const suffix = isBase ? "" : bp;

    cssVars[varName("col-span", suffix)] = clamp(
      spanValues[bp] ?? spanValues.base,
      1,
      12,
    );
    classes.push(SPAN_FLOW[prefix]);
  }

  return (
    <div
      {...other}
      className={clsx(classes, className)}
      style={{ ...cssVars, ...style } as CSSProperties}
    >
      {children}
    </div>
  );
}
