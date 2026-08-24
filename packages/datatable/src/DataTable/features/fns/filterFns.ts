/*
 * Custom Filter Functions
 * All filter functions only run during client-side filtering
 */

import type { FilterFn, Row } from "@tanstack/react-table";

// 注意:不能使用MyFeatures类型参数, 这会导致循环引用
/**
 * 单元格值不包含在filterValue数组中行
 * 该函数用于过滤列表, 过滤列表逻辑与filterValue相反
 */
export const filterFn_arrNot: FilterFn<any, any> = (
  row: Row<any, any>,
  columnId: string,
  filterValue: Array<unknown>,
) => {
  return !filterValue.some((val) => row.getValue(columnId) === val);
};
// 当为空数组时自动设置为undefined
filterFn_arrNot.autoRemove = (val: any) => !val?.length;
