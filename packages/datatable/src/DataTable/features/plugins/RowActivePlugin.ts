import {
  type OnChangeFn,
  type Table,
  type Row,
  type Updater,
  type RowData,
  type TableFeature,
  makeStateUpdater,
  type TableFeatures,
  assignTableAPIs,
  assignPrototypeAPIs,
  cloneState,
} from "@tanstack/react-table";

// define types for our new feature's custom state
export type RowActiveState = string | number | null;
// define types for our new feature's table state
export interface TableState_RowActive {
  rowActive: RowActiveState;
}
// define types for our new feature's table options
export interface TableOptions_RowActive {
  /**
   * - Enables/disables row active for all rows in the table OR
   * - A function that given a row, returns whether to enable/disable row active for that row
   * @default true
   */
  enableRowActive?: boolean;
  /**
   * If provided, this function will be called with an `updaterFn` when `state.rowActive` changes.
   * This overrides the default internal state management,
   * so you will need to persist the state change either fully or partially outside of the table.
   */
  onRowActiveChange?: OnChangeFn<RowActiveState>;
}
// Define types for our new feature's table APIs
export interface Table_RowActive {
  getActivedRowId: () => string;
  /**
   * Checks whether one row id is actived.
   */
  getIsSomeRowActived: () => boolean;
  /**
   * Updates row selection state with a next map or updater function.
   */
  setRowActive: (updater: Updater<RowActiveState>) => void;
  /**
   * Resets the **rowActive** state to the `initialState.rowActive`, or `true` can be passed to force a default blank state reset to `{}`.
   */
  resetRowActive: (defaultState?: boolean) => void;
}
export interface Row_RowActive {
  toggleActived: (value?: boolean) => void;
  getIsActived: () => boolean;
  getCanActive: () => boolean;
  getToggleActivedHandler: () => (event: unknown) => void;
}

// To make a custom feature key type-safe, add it to the exported interfaces with declaration merging
declare module "@tanstack/react-table" {
  interface Plugins {
    rowActivePlugin: TableFeature;
  }

  interface TableState_FeatureMap {
    rowActivePlugin: TableState_RowActive;
  }

  interface TableOptions_FeatureMap<
    TFeatures extends TableFeatures,
    TData extends RowData,
  > {
    rowActivePlugin: TableOptions_RowActive;
  }

  interface Table_FeatureMap<
    TFeatures extends TableFeatures,
    TData extends RowData,
  > {
    rowActivePlugin: Table_RowActive;
  }

  interface Row_FeatureMap<
    TFeatures extends TableFeatures,
    TData extends RowData,
  > {
    rowActivePlugin: Row_RowActive;
  }
}

// Here is all of the actual code for our new feature
export const rowActivePlugin: TableFeature = {
  initTableInstanceData: (table) => {
    // @ts-ignore - _lastActivedRowId is row active table instance data
    table._lastActivedRowId = null;
  },
  resetTableInstanceData: (table) => {
    // @ts-ignore - _lastActivedRowId is row active table instance data
    table._lastActivedRowId = null;
  },
  getInitialState: (initialState) => {
    return {
      rowActive: null,
      ...initialState, // must come last
    };
  },
  getDefaultTableOptions: (table) => {
    return {
      onRowActiveChange: makeStateUpdater("rowActive", table),
      enableRowActive: true,
    };
  },
  // if you need to add a default column definition...
  // getDefaultColumnDef: () => {},

  constructTableAPIs: (table) => {
    assignTableAPIs("rowActivePlugin", table, {
      table_setRowActive: {
        fn: (updater) => table_setRowActive(table, updater),
      },
      table_resetRowActive: {
        fn: (defaultState?: boolean) =>
          table_resetRowActive(table, defaultState),
      },
      table_getIsSomeRowActived: {
        fn: () => table_getIsSomeRowActived(table),
      },
      table_getActivedRowId: {
        fn: () => table_getAcitvedRowId(table),
      },
    });
  },

  assignRowPrototype: (prototype, table) => {
    assignPrototypeAPIs("rowActivePlugin", prototype, table, {
      row_toggleActived: {
        fn: (row) => row_toggleActived(row),
      },
      row_getIsActived: {
        fn: (row) => row_getIsActived(row),
      },
      row_getCanActive: {
        fn: (row) => row_getCanActive(row),
      },
      row_getToggleActivedHandler: {
        fn: (row) => row_getToggleActivedHandler(row),
      },
    });
  },
};

//#region utils fns
/**
 * Routes a row selection updater through the table's selection change handler.
 *
 * The updater may be a next selection map or a function of the previous map,
 * matching the instance `table.setRowSelection` behavior.
 *
 * @example
 * ```ts
 * table_setRowActive(table, (old) => rowId)
 * table_setRowActive(table, rowId))
 * ```
 */
export function table_setRowActive<
  TFeatures extends TableFeatures,
  TData extends RowData,
>(table: Table<TFeatures, TData>, updater: Updater<RowActiveState>) {
  const oldValue = (table.atoms as any).rowActive?.get();
  const newValue = typeof updater === "function" ? updater(oldValue) : updater;

  if (newValue !== oldValue) {
    // Unguarded: there is no auto reset and selection maps can scale to the
    // full row count, where an O(n) comparison on every gesture would be pure
    // overhead for real changes.
    (table.options as any).onRowActiveChange?.(updater);
  }
}

/**
 * Resets `rowSelection` to the configured initial state or feature default.
 *
 * With no argument, the reset clones `table.initialState.rowSelection` when it
 * exists. Passing `true` ignores initial state and resets to `{}`.
 *
 * @example
 * ```ts
 * table_resetRowActive(table)
 * table_resetRowActive(table, true)
 * ```
 */
export function table_resetRowActive<
  TFeatures extends TableFeatures,
  TData extends RowData,
>(table: Table<TFeatures, TData>, defaultState?: boolean) {
  // @ts-ignore - _lastActivedRowId is part of the RowSelection feature
  table._lastActivedRowId = null;
  table_setRowActive(
    table,
    defaultState
      ? {}
      : Object.assign(
          {},
          cloneState((table.initialState as any).rowActive ?? {}),
        ),
  );
}

/**
 * Returns the ids of all selected rows.
 *
 * @example
 * ```ts
 * const acitvedRowId = table_getAcitvedRowId(table)
 * ```
 */
export function table_getAcitvedRowId<
  TFeatures extends TableFeatures,
  TData extends RowData,
>(table: Table<TFeatures, TData>): string {
  return (table.atoms as any).rowActive?.get();
}

/**
 * Checks whether at least one row id is selected.
 *
 * The result stays true when every row is selected.
 *
 * @example
 * ```ts
 * const someRowActived = table_getIsSomeRowActived(table)
 * ```
 */
export function table_getIsSomeRowActived<
  TFeatures extends TableFeatures,
  TData extends RowData,
>(table: Table<TFeatures, TData>) {
  return (table.atoms as any).rowActive?.get() !== null;
}

// Row API

/**
 * Selects or deselects this row.
 *
 * Omitting `value` toggles the row. Child rows are selected recursively unless
 * `opts.selectChildren` is `false`, sub-row selection is disabled, or the row
 * only supports single selection. Pass `deselectParents: true` to also remove
 * ancestor row ids from the selection when this row is deselected.
 *
 * @example
 * ```ts
 * row_toggleSelected(row)
 * row_toggleSelected(row, true)
 * row_toggleSelected(row, false)
 * row_toggleSelected(row, true, { selectChildren: false })
 * row_toggleSelected(row, false, { deselectParents: true })
 * ```
 */
export function row_toggleActived<
  TFeatures extends TableFeatures,
  TData extends RowData,
>(row: Row<TFeatures, TData>) {
  const isActived = row_getIsActived(row);

  if (!isActived) {
    table_setRowActive(row.table, row.id);
  }
}

/**
 * Checks whether this row id is selected in `state.rowSelection`.
 *
 * Missing row ids are treated as not selected.
 *
 * @example
 * ```ts
 * const actived = row_getIsActived(row)
 * ```
 */
export function row_getIsActived<
  TFeatures extends TableFeatures,
  TData extends RowData,
>(row: Row<TFeatures, TData>) {
  const rowActive = (row.table.atoms as any).rowActive?.get() ?? null;
  return row.id === rowActive;
}

/**
 * Checks whether this row can be selected.
 *
 * `options.enableRowSelection` may be a boolean or a row predicate; it defaults
 * to `true`.
 *
 * @example
 * ```ts
 * const canActive = row_getCanActive(row)
 * ```
 */
export function row_getCanActive<
  TFeatures extends TableFeatures,
  TData extends RowData,
>(row: Row<TFeatures, TData>) {
  const options = row.table.options as any;
  if (typeof options.enableRowActive === "function") {
    return options.enableRowActive(row);
  }

  return options.enableRowActive ?? true;
}

/**
 * Creates a checkbox-style handler that selects or deselects this row.
 *
 * The handler is a no-op when the row cannot be selected and reads
 * `event.target.checked`. Shift events select or deselect the inclusive range
 * from the most recent selectable row handled by this table. Pass
 * `selectChildren: false` to limit changes to rows explicitly present in the
 * display-order interval, and `deselectParents: true` to remove ancestor row
 * ids from the selection when rows are deselected.
 *
 * @example
 * ```ts
 * const onChange = row_getToggleSelectedHandler(row)
 * ```
 */
export function row_getToggleActivedHandler<
  TFeatures extends TableFeatures,
  TData extends RowData,
>(row: Row<TFeatures, TData>) {
  const canActive = row_getCanActive(row);

  return (ev: unknown) => {
    if (!canActive) return;
    row_toggleActived(row);
  };
}

//#endregion
