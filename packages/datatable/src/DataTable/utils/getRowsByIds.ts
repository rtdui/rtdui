/**
 * 根据ids从行数据中的获取匹配的行
 * 该函数与@tanstack/react-table无关
 */
export function getRowsByIds(
  data: Record<string, any>[],
  selectedIds: string[],
  getRowId: (row: any, index: number) => any = (row) => row.id,
  getSubRows?: (
    originalRow: any,
    index: number,
  ) => undefined | Record<string, any>[],
) {
  const selectedRows: Record<string, any>[] = [];
  // const selectedRowsById: Record<string, any> = {};

  // Filters top level and nested rows
  const recurseRows = (rows: Record<string, any>[], depth = 0) =>
    rows.forEach((row, index) => {
      const rowId = String(getRowId(row, 0));
      const isSelected = selectedIds.includes(rowId);

      if (isSelected) {
        selectedRows.push(row);
        // selectedRowsById[rowId] = row;
      }
      const subRows = getSubRows?.(row, 0);
      if (subRows?.length) {
        recurseRows(subRows, depth + 1);
      }
    });

  recurseRows(data);

  // return {
  //   selectedRows,
  //   selectedRowsById,
  // };

  return selectedRows;
}
