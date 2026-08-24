/*
 * Custom Sort Functions
 * All sort functions only run during client-side sorting
 */

import type { SortFn, Row } from "@tanstack/react-table";
import { pinyinComparer } from "../../utils";

// 注意:不能使用MyFeatures类型参数, 这会导致循环引用
/** 拼音排序函数 */
export const sortFn_pinyin: SortFn<any, any> = (
  rowA: Row<any, any>,
  rowB: Row<any, any>,
  columnId: string,
) => {
  return pinyinComparer(rowA.original[columnId], rowB.original[columnId]);
};
