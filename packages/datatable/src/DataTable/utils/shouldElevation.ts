import type { Table, Column } from "@tanstack/react-table";
import type { MyFeatures } from "../features/getFeatures";

/**
 * 是否是左侧最后一个固定列
 * @param table
 * @param column
 * @param scrolling
 * @returns
 */
export function shouldElevationLeft(
  table: Table<MyFeatures, any>,
  column: Column<MyFeatures, any>,
) {
  const leftPinned = table.atoms.columnPinning.get().start!;
  const index = leftPinned.findIndex((d) => d === column.id);
  if (index > -1 && index === leftPinned.length - 1) {
    return true;
  }
  return false;
}

/**
 * 是否是右侧第一个固定列
 * @param table
 * @param column
 * @param scrolling
 * @returns
 */
export function shouldElevationRight(
  table: Table<MyFeatures, any>,
  column: Column<MyFeatures, any>,
) {
  const rightPinned = table.atoms.columnPinning.get().end!;
  const index = rightPinned.findIndex((d) => d === column.id);
  // if (index === rightPinned.length - 1) {
  if (index === 0) {
    return true;
  }
  return false;
}
