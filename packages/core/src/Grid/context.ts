import type { ResponsiveMode } from "../theme.types";
import { createSafeContext } from "../utils";

/** 栅格响应式模式，由 Grid 注入，GridCol 读取以决定使用哪种断点变体 */
export const [GridContext, useGridContext] = createSafeContext<ResponsiveMode>(
  "Grid context was not found in the tree",
);
