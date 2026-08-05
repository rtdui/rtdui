export * from "./DataTable";
export * from "./DataTableSelect";

export * from "./utils";

export type * from "@tanstack/table-core";

import type {
  CellContext,
  RowData,
  SortingFn,
  FilterFn,
} from "@tanstack/table-core";
import type {
  RowActiveInstance,
  RowActiveOptions,
  RowActiveRow,
  RowActiveTableState,
} from "./DataTable/features/RowActive";

export type { RowActiveState } from "./DataTable/features/RowActive";

declare module "@tanstack/table-core" {
  //merge our new feature's state with the existing table state
  interface TableState extends RowActiveTableState {}
  //merge our new feature's state with the existing table state
  interface InitialTableState extends Partial<RowActiveTableState> {}
  //merge our new feature's options with the existing table options
  interface TableOptionsResolved<
    TData extends RowData,
  > extends RowActiveOptions<TData> {}
  //merge our new feature's instance APIs with the existing table instance APIs
  interface Table<TData extends RowData> extends RowActiveInstance<TData> {}
  // if you need to add row instance APIs...
  interface Row<TData extends RowData> extends RowActiveRow {}

  interface TableOptions<TData extends RowData> {
    /** 为getRowId定义一个函数重载 */
    getRowId?: (
      originalRow: TData,
      index?: number, // 重新定义index为可选的
      parent?: Row<TData>,
    ) => string;
    /** 为getSubRows定义一个函数重载 */
    getSubRows?: (
      originalRow: TData,
      index?: number, // 重新定义index为可选的
    ) => undefined | TData[];
  }

  interface SortingFns {
    pinyin: SortingFn<unknown>;
  }

  interface FilterFns {
    arrHas: FilterFn<unknown>;
    arrNot: FilterFn<unknown>;
  }

  interface ColumnMeta<TData extends RowData, TValue> {
    align?: "left" | "center" | "right";
    showFilterList?: boolean;
    expandable?: boolean;
    pinToLeft?: boolean;
    pinToRight?: boolean;
  }
  interface TableMeta<TData extends RowData> {
    addRow?: (newRow: TData) => void;
    changeRow?: (
      params: CellContext<TData, any> & {
        value: any;
      },
    ) => void;
    deleteRow?: () => void;
    getChanges?: () => {
      added: any[];
      changed: Record<string, any>;
      deleted: any[];
    };
    getSelectedRowIds?: () => any[];
  }
}
