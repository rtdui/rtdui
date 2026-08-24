import { useMemo } from "react";
import type {
  ColumnDef,
  FilterFn,
  FilterFnOption,
  SortFnOption,
} from "@tanstack/react-table";
import type { DataType, MyFeatures } from "../features/getFeatures";

export interface UseDynamicColumnDefsArgs {
  data: any[];
  formatHeader?: (key: string) => any;
}

/**
 * 从数据行对象中自动获得列定义, 内部会侦测属性值的数据类型. 并根据数据类型决定列定义中的相关属性:
 * - id: key
 * - accessorKey: key
 * - cell: null -> ""
 */
export function useDynamicColumnDefs(params: UseDynamicColumnDefsArgs) {
  const { data, formatHeader = defaultFormatHeader } = params;
  const columnDefs = useMemo<Array<ColumnDef<MyFeatures, any>>>(() => {
    if (data.length === 0) return [];
    return Object.keys(data[0]).map((key): ColumnDef<MyFeatures, any> => {
      const dataType = detectDataType(data, key);
      return {
        id: key,
        accessorKey: key,
        header: formatHeader(key),
        meta: { dataType },
        sortFn: getSortFn(dataType),
        filterFn: getFilterFn(dataType),
        cell: (info) => renderValue(info.getValue(), dataType),
      };
    });
  }, [data]);

  return columnDefs;
}

/**
 * camelCase, PascalCase, snake_case, kebab-case to SpaceCase
 * getUserData, GetUserData, get_user_data, get-user-data -> Get User Data
 * @param key
 */
function defaultFormatHeader(str: string) {
  return (
    str
      .replace(/([a-z0-9])([A-Z])/g, "$1 $2") // split camelCase
      .replace(/[_-]+/g, " ") // split snake_case / kebab-case
      .charAt(0) // 首字母大写
      .toUpperCase() + str.slice(1)
  );
}

// Render a cell value based on its data type.
function renderValue(value: unknown, dataType: DataType) {
  if (value == null) return "";
  if (dataType === "date") return (value as Date).toLocaleDateString();
  if (dataType === "boolean") return (value as boolean) ? "Yes" : "No";
  return String(value);
}

// Inspect a sample value for a key and decide its data type.
function detectDataType(data: any[], key: string): DataType {
  const sample = data.find((row) => row[key] != null)?.[key];
  if (sample instanceof Date) return "date";
  if (typeof sample === "boolean") return "boolean";
  if (typeof sample === "number") return "number";
  return "string";
}

// Pick a built-in sort fn (by name) based on the data type.
function getSortFn(dataType: DataType): SortFnOption<MyFeatures, any> {
  switch (dataType) {
    case "number":
    case "boolean": // (true > false)  = ("Yes" > "No") = ("是" > "否") = true
      return "basic"; // 首次升序, 基于 a === b ? 0 : a > b ? 1 : -1
    case "date":
      return "datetime";
    case "string":
    default:
      return "alphanumeric";
  }
}

// Pick a filter fn based on the data type. Mixes built-in fns (by name) with
// the custom fns defined above.
function getFilterFn(dataType: DataType): FilterFnOption<MyFeatures, any> {
  switch (dataType) {
    case "number":
      return "inNumberRange";
    case "boolean":
      return booleanFilterFn;
    case "date":
      return "inDateRange";
    case "string":
    default:
      return "includesString";
  }
}

// Custom filter fns for the data types that have no suitable built-in.
// Per convention, standalone fns use `any` for TData since they aren't shape-specific.
const booleanFilterFn: FilterFn<MyFeatures, any> = (
  row,
  columnId,
  filterValue,
) => {
  if (filterValue === "" || filterValue == null) return true;
  return renderValue(row.getValue(columnId), "boolean") === String(filterValue);
};
