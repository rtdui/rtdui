import type { SplitterPaneSize } from "@rtdui/hooks";
import { createSafeContext } from "../utils";

export interface SplitterContextValue {
  // getStyles: (GetStylesApi<SplitterFactory>);
  sizes: SplitterPaneSize[];
  collapsed: boolean[];
  orientation: "horizontal" | "vertical";
  getPaneStyle: (index: number) => React.CSSProperties;
}

export const [SplitterContext, useSplitterContext] =
  createSafeContext<SplitterContextValue>(
    "Splitter component was not found in the tree",
  );
