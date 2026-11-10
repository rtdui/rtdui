import type { SplitterPaneSize } from "@rtdui/hooks";
import { useSplitterContext } from "../context";
import clsx from "clsx";

export interface SplitterPaneProps extends React.ComponentProps<"div"> {
  /** Initial size, a `number`/`%` is a flexible size (shares leftover space), `px`/`rem` is a fixed size. A bare number is treated as a percentage. */
  defaultSize: SplitterPaneSize; // for useSplitter

  /** Minimum size in the same units as `defaultSize` @default 0 */
  min?: SplitterPaneSize;

  /** Maximum size in the same units as `defaultSize`, no limit by default */
  max?: SplitterPaneSize;

  /** Whether this pane can be collapsed @default false */
  collapsible?: boolean;

  /** Size below which the pane snaps to collapsed, defaults to `min` */
  collapseThreshold?: SplitterPaneSize;

  /** Pane content */
  children?: React.ReactNode;

  /** @internal Index set by parent */
  __index?: number;
}

export function SplitterPane(props: SplitterPaneProps) {
  const {
    className,
    style,
    children,
    defaultSize,
    min,
    max,
    collapsible,
    collapseThreshold,
    __index,
    ...others
  } = props;

  const ctx = useSplitterContext();
  const isCollapsed = ctx.collapsed[__index!];

  const sizeStyle = ctx.getPaneStyle(__index!);

  return (
    <div
      className={clsx("splitter-pane", "overflow-auto", className)}
      style={{ ...sizeStyle, ...style }}
      data-collapsed={isCollapsed || undefined}
      {...others}
    >
      {children}
    </div>
  );
}
