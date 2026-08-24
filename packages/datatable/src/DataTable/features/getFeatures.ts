import {
  tableFeatures,
  stockFeatures,
  filterFn_arrHas,
  filterFn_arrIncludes,
  filterFn_arrIncludesAll,
  filterFn_arrIncludesSome,
  filterFn_between,
  filterFn_betweenInclusive,
  filterFn_empty,
  filterFn_endsWith,
  filterFn_equals,
  filterFn_equalsString,
  filterFn_equalsStringSensitive,
  filterFn_greaterThan,
  filterFn_greaterThanOrEqualTo,
  filterFn_inDateRange,
  filterFn_inNumberRange,
  filterFn_includesString,
  filterFn_includesStringSensitive,
  filterFn_lessThan,
  filterFn_lessThanOrEqualTo,
  filterFn_notEmpty,
  filterFn_startsWith,
  filterFn_weakEquals,
  sortFn_alphanumeric,
  sortFn_alphanumericCaseSensitive,
  sortFn_basic,
  sortFn_datetime,
  sortFn_text,
  sortFn_textCaseSensitive,
  aggregationFn_sum,
  aggregationFn_min,
  aggregationFn_max,
  aggregationFn_extent,
  aggregationFn_mean,
  aggregationFn_median,
  aggregationFn_unique,
  aggregationFn_uniqueCount,
  aggregationFn_count,
  aggregationFn_first,
  aggregationFn_last,
  metaHelper,
  createFilteredRowModel,
  createSortedRowModel,
  createPaginatedRowModel,
  createExpandedRowModel,
  createGroupedRowModel,
  createFacetedRowModel,
  createFacetedMinMaxValues,
  createFacetedUniqueValues,
  type CellContext,
  type Table,
} from "@tanstack/react-table";
import { sortFn_pinyin } from "./fns/sortFns";
import { filterFn_arrNot } from "./fns/filterFns";
import { rowActivePlugin } from "./plugins/RowActivePlugin";

export type ID = string;
export type ErrorKey = string;
export type ErrorText = string;
export type RowDataObject = Record<string, any>;

export interface Changes {
  changes: {
    added: RowDataObject[];
    changed: Record<ID, RowDataObject>;
    deleted: ID[];
  };
  errors: Record<ID, Record<ErrorKey, ErrorText>>;
}

export type Rule = (
  value: any,
  row: RowDataObject,
  data: RowDataObject[],
) => string | null | undefined;

export interface ExtraTableMeta {
  addRow: (newRow: RowDataObject) => void;
  changeRow: (
    params: CellContext<MyFeatures, any, any> & {
      value: any;
    },
  ) => void;
  deleteRow: () => void;
  getChanges: () => Changes["changes"];
  getSelectedRowIds: () => ID[];
  getSelectedRows: () => RowDataObject[];
  getActivedRowId: () => ID;
  getActivedRow: () => RowDataObject;
  getState: () => Record<string, any>;
  getTable: () => Table<MyFeatures, any>;
}

export type DataType = "string" | "number" | "boolean" | "date";

export interface ExtraColumnMeta {
  align?: "left" | "center" | "right";
  /** Whether to show filter list in table header cell. */
  showFilterList?: boolean;
  /** Whether to show filter input in table header cell. */
  showFilterEditor?: boolean;
  /** Whether to render the expand button on this column while table tree */
  expandable?: boolean;
  /** Decide whether to pin the column to the left */
  pinToLeft?: boolean;
  /** Decide whether to pin the column to the right */
  pinToRight?: boolean;
  /** Explicit specify the data type of column for better inference */
  dataType?: DataType;
}

export interface GetFeaturesOptions {
  // enableCellSelection?: boolean; // cellSelectionFeature
  // enableCellSpanning?: boolean; // cellSpanningFeature
  enableColumnFilters?: boolean; // columnFilteringFeature, columnFacetingFeature, filteredRowModel, facetedRowModel,facetedMinMaxValues,facetedUniqueValues
  // enableGlobalFilter?: boolean; // globalFilteringFeature
  enableGrouping?: boolean; // globalFilteringFeature, groupedRowModel
  // enableColumnPinning?: boolean; // columnPinningFeature
  // enableColumnResizing?: boolean; // columnResizingFeature
  // enableHiding?: boolean; // columnVisibilityFeature
  enableExpanding?: boolean; // rowExpandingFeature, expandedRowModel
  // enableRowPinning?: boolean; // rowPinningFeature
  // enableRowSelection?: boolean; // rowSelectionFeature
  enableSorting?: boolean; // rowSortingFeature, sortedRowModel

  // 表选项中无这些选项
  // enableColumnReorder?: boolean; // columnOrderingFeature
  // enableColumnSizing?: boolean; // columnSizingFeature
  enablePagination?: boolean; // rowPaginationFeature, paginatedRowModel
  // enableAggregation?: boolean; // rowAggregationFeature
}

/**
 * New in V9! Tell the table which features and row models we want to use.
 * features cover: Features, Row models, Filter fns, Sort fns, Aggregation fns, Table metas, Columns metas, other metas
 * this includes all additional features
 */
export function getFeatures(options: GetFeaturesOptions) {
  const {
    // enableCellSelection,
    // enableCellSpanning,
    enableColumnFilters,
    // enableGlobalFilter,
    enableGrouping,
    // enableColumnPinning,
    // enableColumnResizing,
    // enableHiding,
    enableExpanding,
    // enableRowPinning,
    // enableRowSelection,
    enableSorting,

    // enableColumnReorder,
    // enableColumnSizing,
    enablePagination,
    // enableAggregation,
  } = options;
  // util method to create sharable TFeatures object/type
  return tableFeatures({
    //#region features
    ...stockFeatures,
    /*-- 以下是自定义的 --*/
    rowActivePlugin,
    //#endregion features

    //#region rowModels
    /* 在内部, 每个行模型应用于数据的顺序(如果它们的功能被启用)：
     * getCoreRowModel(always included) -> getFilteredRowModel -> getGroupedRowModel -> getSortedRowModel -> getExpandedRowModel -> getPaginatedRowModel -> getRowModel
     * getRowModel(): 它将使用所有其他行模型来生成最终的行模型, 它是用于渲染表行的最终行模型。
     *
     * 每个行模型提供3个属性：
     * - rows - An array of rows. only rows in top level
     * - flatRows - An array of rows, but all sub-rows are flattened into the top level.
     * - rowsById - An object of rows, where each row is keyed by its id. This is useful for quickly looking up rows by their id with better performance.
     */
    filteredRowModel: enableColumnFilters
      ? createFilteredRowModel()
      : undefined, // for columnFilteringFeature and globalFilteringFeature(when enabled)
    groupedRowModel: enableGrouping ? createGroupedRowModel() : undefined, // for columnGroupingFeature and rowAggregationFeature(when enabled)
    sortedRowModel: enableSorting ? createSortedRowModel() : undefined, // for rowSortingFeature
    expandedRowModel: enableExpanding ? createExpandedRowModel() : undefined, // for rowExpandingFeature
    paginatedRowModel: enablePagination ? createPaginatedRowModel() : undefined, // for rowPaginationFeature
    facetedRowModel: enableColumnFilters ? createFacetedRowModel() : undefined, // Faceted filtering for columnFacetingFeature
    facetedMinMaxValues: enableColumnFilters
      ? createFacetedMinMaxValues()
      : undefined, // Min/max for columnFacetingFeature
    facetedUniqueValues: enableColumnFilters
      ? createFacetedUniqueValues()
      : undefined, // Unique values for columnFacetingFeature
    //#endregion rowModels

    //#region 注册各种函数,以便用字符串名使用
    filterFns: {
      arrHas: filterFn_arrHas,
      arrIncludes: filterFn_arrIncludes,
      arrIncludesAll: filterFn_arrIncludesAll,
      arrIncludesSome: filterFn_arrIncludesSome,
      between: filterFn_between,
      betweenInclusive: filterFn_betweenInclusive,
      empty: filterFn_empty,
      endsWith: filterFn_endsWith,
      equals: filterFn_equals,
      equalsString: filterFn_equalsString,
      equalsStringSensitive: filterFn_equalsStringSensitive,
      greaterThan: filterFn_greaterThan, // 不包含在遗留的filterFns中
      greaterThanOrEqualTo: filterFn_greaterThanOrEqualTo, // 不包含在遗留的filterFns中
      inDateRange: filterFn_inDateRange,
      inNumberRange: filterFn_inNumberRange,
      includesString: filterFn_includesString,
      includesStringSensitive: filterFn_includesStringSensitive,
      lessThan: filterFn_lessThan, // 不包含在遗留的filterFns中
      lessThanOrEqualTo: filterFn_lessThanOrEqualTo, // 不包含在遗留的filterFns中
      notEmpty: filterFn_notEmpty,
      startsWith: filterFn_startsWith,
      weakEquals: filterFn_weakEquals,
      /*-- 以下是自定义的 --*/
      arrNot: filterFn_arrNot,
    },
    sortFns: {
      alphanumeric: sortFn_alphanumeric, // 字母与数字混合是的精确排序, 字符串中的数字会按数值比较,而非Unicode码值
      alphanumericCaseSensitive: sortFn_alphanumericCaseSensitive,
      basic: sortFn_basic, // 基于: `a > b ? 1 : a < b ? -1 : 0` 逻辑, [JS中运算符会对操作数进行自动转换](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Less_than)
      datetime: sortFn_datetime, // 转换为时间戳后进行数值比较
      text: sortFn_text, // 转换为小写后以Unicode码点值比较
      textCaseSensitive: sortFn_textCaseSensitive, // 不转换以Unicode码值比较
      /*-- 以下是自定义的 --*/
      pinyin: sortFn_pinyin,
    },
    aggregationFns: {
      sum: aggregationFn_sum,
      min: aggregationFn_min,
      max: aggregationFn_max,
      extent: aggregationFn_extent,
      mean: aggregationFn_mean,
      median: aggregationFn_median,
      unique: aggregationFn_unique,
      uniqueCount: aggregationFn_uniqueCount,
      count: aggregationFn_count,
      first: aggregationFn_first,
      last: aggregationFn_last,
    },
    //#endregion 注册各种函数,以便用字符串名使用

    //#region 注册各种Meta, 以便让TS识别
    tableMeta: metaHelper<ExtraTableMeta>(),
    columnMeta: metaHelper<ExtraColumnMeta>(),
    //#endregion
  });
}

// Use typeof to get the type
export type MyFeatures = ReturnType<typeof getFeatures>;
