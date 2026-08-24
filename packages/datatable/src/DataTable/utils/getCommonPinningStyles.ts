import type { CSSProperties } from "react";
import type { Column } from "@tanstack/react-table";
import type { MyFeatures } from "../features/getFeatures";

/**
 * 该方法源自于官方的sticky pinned column的例子: https://tanstack.com/table/latest/docs/framework/react/examples/column-pinning-sticky
 *
 * 该方法sticky pinned column要想工作table必须设置一些样式: border-collapse: separate; border-spacing: 0;
 *
 * 该方法的局限性:
 * 1. 组列中的列进行分组时的问题, left和right的取值没考虑colspan
 * 2. boxShadow 只会应用到叶子列, 组列不会应用.
 * 3. 同时存在表头单元格sticky和数据单元格pinned的问题.
 *
 * 基于此, 项目中并未使用该方法, 留作参考
 */
export const getCommonPinningStyles = (
  column: Column<MyFeatures, any>,
): CSSProperties => {
  const isPinned = column.getIsPinned();
  const isLastLeftPinnedColumn =
    isPinned === "start" && column.getIsLastColumn("start"); // column.getIsLastColumn()只会判断叶子列, 非叶子列被忽略.
  const isFirstRightPinnedColumn =
    isPinned === "end" && column.getIsFirstColumn("end"); // column.getIsFirstColumn()只会判断叶子列, 非叶子列被忽略.

  return {
    boxShadow: isLastLeftPinnedColumn
      ? "-4px 0 4px -4px gray inset"
      : isFirstRightPinnedColumn
        ? "4px 0 4px -4px gray inset"
        : undefined,
    left: isPinned === "start" ? `${column.getStart("start")}px` : undefined, // column.getStart()取值没考虑colspan的清空
    right: isPinned === "end" ? `${column.getAfter("end")}px` : undefined, // column.getStart()取值没考虑colspan的清空
    opacity: isPinned ? 0.95 : 1,
    position: isPinned ? "sticky" : "relative",
    width: column.getSize(),
    zIndex: isPinned ? 1 : 0, // 同时存在表头行中的单元格sticky和数据行中单元格pinned的问题.
  };
};
