import { type CSSProperties } from "react";
import { clsx } from "clsx";
import { GridCol } from "./GridCol";
import {
  activeBreakpoints,
  COL_GAP,
  CONTAINER,
  GRID_COLS,
  ROW_GAP,
  varName,
  variantPrefix,
} from "./classNames";
import { GridContext } from "./context";
import {
  resolveResponsive,
  type Responsive,
  type ResponsiveMode,
} from "../theme.types";

export interface GridProps extends React.ComponentProps<"div"> {
  /** 响应式实现方式，默认 "media" */
  mode?: ResponsiveMode;
  /** 栅格列数，默认 12 */
  columns?: number;
  /** 列间距（响应式），单位与 Tailwind 间距刻度一致，默认 1, 值映射到tailwind: `gap-x-<colGap>` */
  colGap?: Responsive<number>;
  /** 行间距（响应式），单位与 Tailwind 间距刻度一致，默认 1, 值映射到tailwind: `gap-y-<rowGap>` */
  rowGap?: Responsive<number>;
}

/**
 * 12 列栅格容器，基于 CSS grid 实现。
 * 响应式通过媒介查询（mode="media"）或容器查询（mode="container"）完成。
 * 取值走内联样式自定义属性，class 只负责公式与断点选择（全部为完整字面量）。
 */
export function Grid(props: GridProps) {
  const {
    mode = "media",
    columns = 12,
    colGap = 1,
    rowGap = 1,
    className,
    style,
    children,
    ...rest
  } = props;

  const breakpoints = activeBreakpoints(mode);
  const colGapValues = resolveResponsive(colGap, 1);
  const rowGapValues = resolveResponsive(rowGap, 1);

  const cssVars: Record<string, string | number> = {};
  const classes: string[] = ["grid", GRID_COLS];

  cssVars[varName("cols", "")] = columns;

  cssVars[varName("col-gap", "")] = colGapValues.base;
  cssVars[varName("row-gap", "")] = rowGapValues.base;
  classes.push(COL_GAP[""], ROW_GAP[""]);

  for (const bp of breakpoints) {
    const prefix = variantPrefix(bp, mode);
    if (colGapValues[bp] !== undefined) {
      cssVars[varName("col-gap", bp)] = colGapValues[bp];
      classes.push(COL_GAP[prefix]);
    }
    if (rowGapValues[bp] !== undefined) {
      cssVars[varName("row-gap", bp)] = rowGapValues[bp];
      classes.push(ROW_GAP[prefix]);
    }
  }

  // container 查询的容器必须是祖先元素：查询无法作用于容器自身，
  // 因此 container 模式下把 @container 放到外层包装元素，栅格元素作为其后代响应断点。
  const isContainer = mode === "container";

  const grid = (
    <div
      {...(isContainer ? {} : rest)}
      className={clsx(classes, isContainer ? undefined : className)}
      style={
        {
          ...cssVars,
          ...(isContainer ? undefined : style),
        } as CSSProperties
      }
    >
      {children}
    </div>
  );

  return (
    <GridContext value={mode}>
      {isContainer ? (
        <div {...rest} className={clsx(CONTAINER, className)} style={style}>
          {grid}
        </div>
      ) : (
        grid
      )}
    </GridContext>
  );
}

Grid.Col = GridCol;
