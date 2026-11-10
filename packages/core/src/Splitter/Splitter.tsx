import {
  Children,
  cloneElement,
  CSSProperties,
  useImperativeHandle,
} from "react";
import {
  SplitterPaneSize,
  SplitterStep,
  useDirection,
  useMergedRef,
  useSplitter,
  UseSplitterRedistributeFn,
  UseSplitterReturnValue,
} from "@rtdui/hooks";
import { IconGripHorizontal, IconGripVertical } from "@tabler/icons-react";
import { SplitterContext } from "./context";
import { SplitterPane, SplitterPaneProps } from "./SplitterPane/SplitterPane";
import type { ThemeColor } from "../theme.types";
import clsx from "clsx";
import { getColor, rem } from "../utils";

const PX_RE = /^(-?[\d.]+)px$/;
const REM_RE = /^(-?[\d.]+)rem$/;

function isFixedPaneSize(size: SplitterPaneSize): boolean {
  return typeof size === "string" && (PX_RE.test(size) || REM_RE.test(size));
}

function getPaneFlexStyle(
  size: SplitterPaneSize,
  pixelMode: boolean,
): React.CSSProperties {
  const magnitude = typeof size === "number" ? size : parseFloat(size);

  if (!pixelMode) {
    return { flexBasis: `${magnitude}%` };
  }

  if (isFixedPaneSize(size)) {
    return { flexGrow: 0, flexShrink: 1, flexBasis: size as string };
  }

  return { flexGrow: magnitude, flexShrink: 1, flexBasis: 0 };
}

export type SplitterCssVariables = {
  root: "--splitter-line-size" | "--splitter-handle-color";
};

export interface SplitterProps extends React.ComponentProps<"div"> {
  /** Layout direction @default 'horizontal' */
  orientation?: "horizontal" | "vertical";

  /** Controlled sizes, each value keeps the unit it was declared in (number/`%` flexible, `px`/`rem` fixed) */
  sizes?: SplitterPaneSize[];

  /** Called during resize with updated sizes, each value keeps its declared unit */
  onSizeChange?: (sizes: SplitterPaneSize[]) => void;

  /** Called when drag starts */
  onResizeStart?: (handleIndex: number) => void;

  /** Called when drag ends */
  onResizeEnd?: (handleIndex: number, sizes: SplitterPaneSize[]) => void;

  /** Called when a panel collapses or expands */
  onCollapseChange?: (panelIndex: number, collapsed: boolean) => void;

  /** How to redistribute space when immediate neighbor is at its min/max */
  redistribute?: "nearest" | "equal" | UseSplitterRedistributeFn;

  /** Keyboard step size, a `number`/`%` is a percentage, `px`/`rem` is resolved to pixels @default 1 */
  step?: SplitterStep;

  /** Shift+arrow step size, a `number`/`%` is a percentage, `px`/`rem` is resolved to pixels @default 10 */
  shiftStep?: SplitterStep;

  /** CSS value for separator line thickness between panes @default 2 */
  lineSize?: number | string;

  /** Key of `theme.colors` or any valid CSS color for the separator line */
  handleColor?: ThemeColor;

  /** Custom icon displayed in the handle thumb, by default uses grip icon based on orientation */
  handleIcon?: React.ReactNode;

  /** Determines whether the thumb with grip icon is displayed on the handle @default true */
  withThumb?: boolean;

  /** Restore the two panes adjacent to a handle to their default ratio (preserving their combined size) when the handle is double-clicked @default true */
  resetOnDoubleClick?: boolean;

  /** Ref to imperative splitter API (sizes, collapse, expand, etc.) */
  splitterRef?: React.RefObject<UseSplitterReturnValue | null>;

  /** Splitter panes */
  children?: React.ReactNode;

  slots?: {
    root?: string;
    handle?: string;
    thumb?: string;
    pane?: string;
  };
}

export function Splitter(props: SplitterProps) {
  const {
    orientation = "horizontal",
    sizes: controlledSizes,
    onSizeChange,
    onResizeStart,
    onResizeEnd,
    onCollapseChange,
    redistribute,
    step,
    shiftStep,
    lineSize = 2,
    handleColor = "base3",
    handleIcon,
    withThumb = true,
    resetOnDoubleClick = true,
    splitterRef,
    children,
    className,
    style,
    ref,
    slots,
    ...other
  } = props;

  const dir = useDirection();

  const paneChildren = Children.toArray(
    children,
  ) as React.ReactElement<SplitterPaneProps>[];

  const panels = paneChildren.map((child) => ({
    defaultSize: child.props.defaultSize,
    min: child.props.min,
    max: child.props.max,
    collapsible: child.props.collapsible,
    collapseThreshold: child.props.collapseThreshold,
  }));

  const splitter = useSplitter({
    panels,
    orientation,
    sizes: controlledSizes,
    onSizeChange,
    onResizeStart,
    onResizeEnd,
    onCollapseChange,
    redistribute,
    step,
    shiftStep,
    dir,
    resetOnDoubleClick,
  });

  useImperativeHandle(splitterRef, () => splitter, [splitter]);

  const getPaneStyle = (index: number) =>
    getPaneFlexStyle(splitter.sizes[index], splitter.pixelMode);

  const mergedRef = useMergedRef(ref, splitter.ref);

  const defaultIcon =
    orientation === "vertical" ? (
      <IconGripHorizontal size={12} />
    ) : (
      <IconGripVertical size={12} />
    );
  const thumbIcon = handleIcon !== undefined ? handleIcon : defaultIcon;

  const items: React.ReactNode[] = [];

  paneChildren.forEach((child, index) => {
    if (index > 0) {
      const handleProps = splitter.getHandleProps({ index: index - 1 });
      const isActive = splitter.activeHandle === index - 1;
      items.push(
        <div
          className={clsx(
            "splitter-handle",
            "relative",
            "touch-none outline-none",
            "grow-0 shrink-0 basis-(--splitter-line-size,2px)",
            "flex justify-center items-center",
            "bg-(--splitter-handle-color)",
            {
              "cursor-col-resize": orientation === "horizontal",
              "cursor-row-resize": orientation === "vertical",
            },
            slots?.handle,
          )}
          key={`handle-${index - 1}`}
          {...handleProps}
        >
          {withThumb && (
            <div
              className={clsx(
                "splitter-thumb",
                "absolute z-1",
                "flex justify-center items-center",
                "rounded-full",
                "bg-base-300 border-base-300",
                {
                  "w-3 h-15": orientation === "horizontal",
                  "w-15 h-3": orientation === "vertical",
                },
                slots?.thumb,
              )}
              data-orientation={orientation}
              data-active={isActive || undefined}
            >
              {thumbIcon}
            </div>
          )}
        </div>,
      );
    }

    items.push(
      cloneElement(child, {
        key: `pane-${index}`,
        __index: index,
      }),
    );
  });

  return (
    <SplitterContext
      value={{
        // getStyles,
        sizes: splitter.sizes,
        collapsed: splitter.collapsed,
        orientation,
        getPaneStyle,
      }}
    >
      <div
        ref={mergedRef}
        className={clsx(
          "splitter-root",
          "flex",
          {
            "flex-col": orientation === "vertical",
          },
          slots?.root,
          className,
        )}
        data-orientation={orientation}
        {...other}
        style={
          {
            "--splitter-line-size": rem(lineSize),
            "--splitter-handle-color": getColor(handleColor),
          } as CSSProperties
        }
      >
        {items}
      </div>
    </SplitterContext>
  );
}

Splitter.Pane = SplitterPane;
