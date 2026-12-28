import {
  useState,
  useEffect,
  useRef,
  useMemo,
  useImperativeHandle,
  type CSSProperties,
} from "react";
import {
  useTable,
  tableOptions,
  flattenBy,
  type AccessorKeyColumnDef,
  type CellContext,
  type Row,
  type TableOptions,
  type ColumnDef,
  type Table,
} from "@tanstack/react-table";
import { DragDropProvider, PointerSensor } from "@dnd-kit/react";
import { move } from "@dnd-kit/helpers";
import {
  IconChevronDown,
  IconChevronRight,
  IconChevronsDown,
  IconChevronsRight,
} from "@tabler/icons-react";
import { klona } from "klona/full";
import { useScrollTrigger } from "@rtdui/hooks";
import { getType, filterProps } from "@rtdui/core";
import type { ThemeBaseSize } from "@rtdui/core";
import { useVirtualizer } from "@tanstack/react-virtual";
import clsx from "clsx";
import { getLeafColumns, getColumnDefId } from "./utils";
import { getVisibleColumns } from "./utils";
import { HeaderCell } from "./HeaderCell";
import { FooterCell } from "./FooterCell";
import { BodyCell } from "./BodyCell";
import { TablePagination } from "./TablePagination";
import { ColumnsVisibility } from "./ColumnsVisibility";
import { GroupDropArea } from "./GroupDropArea";
import { ExportTable } from "./ExportTable";
import { IndeterminateCheckbox } from "./IndeterminateCheckbox";
import { getPinColumnId } from "./utils/columnDefsUtils";
import {
  getFeatures,
  type MyFeatures,
  type Changes,
  type Rule,
  type ExtraTableMeta,
} from "./features/getFeatures";
import { PointerActivationConstraints } from "@dnd-kit/dom";

export interface DataTableProps
  extends
    React.ComponentPropsWithoutRef<"div">,
    Omit<
      TableOptions<MyFeatures, any>,
      | "key"
      | "features"
      | "columns"
      // 外部可以通过useSelector(atom)方式响应状态改变.
      | "state"
      | "onColumnFiltersChange"
      | "onColumnOrderChange"
      | "onColumnPinningChange"
      | "onColumnSizingChange"
      | "onColumnResizingChange"
      | "onColumnVisibilityChange"
      | "onExpandedChange"
      | "onGlobalFilterChange"
      | "onGroupingChange"
      | "onPaginationChange"
      | "onRowPinningChange"
      | "onSortingChange"
      | "onRowSelectionChange"
      | "onRowActiveChange" // 自定义功能
    > {
  ref?: React.Ref<ExtraTableMeta>;
  className?: string;
  /** 样式槽 */
  slots?: {
    container?: string;
    toolbar?: string;
    groupDropArea?: string;
    table?: string;
  };
  /** 表行的高度
   * @default "sm"
   */
  size?: ThemeBaseSize;
  /**
   * 是否显示表头行
   * @default true
   */
  showHeader?: boolean;
  /**
   * 是否显示工具栏
   * @default true
   */
  showToolbar?: boolean;
  /**
   * 是否显示表格和单元格的边框
   * false时只视觉上只显示行下边框
   * @default false
   */
  showBorder?: boolean;
  /**
   * 是否显示表格和单元格的边框大小
   * @default 1
   */
  borderWidth?: number;
  /**
   * row highlight on hover
   * @default true
   */
  rowHighlightOnHover?: boolean;
  /**
   * use CSS table-layout fixed
   * @default true
   */
  fixedLayout?: boolean;
  /**
   * 表格滚动时列头固定在视图顶部
   * @default true
   */
  enableStickyHeader?: boolean;
  /**
   * 自动创建行号列, 自动行号在初始化确定, 后续的排序过滤将不受影响.
   * @default false
   */
  enableAutoRowNumber?: boolean;
  /**
   * 是否启用表格导出
   * @default false
   */
  enableExport?: boolean;
  /**
   * 过滤编辑器中用户输入生效的延迟毫秒数
   * @default 500
   */
  debouncedWait?: number;
  /**
   * 滚动虚拟化器
   * @default false
   */
  enableVirtualized?: boolean;
  /**
   * 是否允许用户拖放调整列序
   * @default true
   */
  enableColumnReorder?: boolean;
  /**
   * 启用行选择功能时, 是否启动点击行选择.
   * @default true
   */
  enableClickRowSelection?: boolean;
  /**
   * 启用多行选择功能时, 全选时的范围是所有行还是当前页内的行.
   * @default true
   */
  selectAllForAllPages?: boolean;
  /**
   * 是否启用分页
   * @default false
   */
  enablePagination?: boolean;

  /**
   * 行点击事件处理, 只针对数据行触发, 不会对分组行等附加行触发
   */
  onRowClick?: (
    e: React.MouseEvent<HTMLTableRowElement>,
    row: Row<MyFeatures, any>,
  ) => void;
  /**
   * 行双击事件处理,, 只针对数据行触发, 不会对分组行等附加行触发
   */
  onRowDoubleClick?: (
    e: React.MouseEvent<HTMLTableRowElement>,
    row: Row<MyFeatures, any>,
  ) => void;

  /**
   * 在编辑模式下, 字段的验证规则
   * @param row
   * @returns
   */
  validate?: Record<string, Rule>;

  /*-- 覆盖TableOptions中的属性 --*/
  /* 防止赋值属性时TS类型错误 */
  columns: any[];
}

/** 属性扩展于TableOptions */
export function DataTable(props: DataTableProps) {
  const {
    ref,
    className,
    slots,
    size = "sm",
    showHeader = true,
    showToolbar = true,
    showBorder = false,
    borderWidth: borderWidthProp = 1,
    /**
     * row highlight on hover
     * @default true
     */
    rowHighlightOnHover = true,
    fixedLayout = true,
    onRowClick,
    onRowDoubleClick,
    validate,
    enableStickyHeader = true,
    enableAutoRowNumber = false,
    enableExport = false,
    debouncedWait = 500,
    enableVirtualized = false,
    enableClickRowSelection = true,
    selectAllForAllPages = true,
    // TableOptions中没有该选项
    enableColumnReorder = true,
    enablePagination = false,

    //#region from TableOptions
    columns: columnsProp,
    // data 必须是稳定的引用
    data: dataProp,
    getRowId = (row) => String(row.id),
    initialState: initialStateProp,
    atoms,
    enableColumnResizing = true,
    columnResizeMode = "onChange", // 'onChange' | 'onEnd';
    enableSorting = true,
    enableMultiSort = true,
    enableSortingRemoval = true,
    sortDescFirst = false,
    getSubRows,
    enableGrouping: enableGroupingProp = false,
    groupedColumnMode = "reorder",
    enableFilters = true, // 控制列过滤和全局过滤
    enableColumnFilters = false,
    enableGlobalFilter = false,
    filterFromLeafRows = false,
    enableHiding = true,
    enableRowSelection = true,
    enableMultiRowSelection = false,
    enableSubRowSelection = false,
    enableCellSpanning = true, // 该选项不起作用,只有列定义中的起作用, 虽然下面的代码的会将此属性值赋值给defaultColumn作为缺省值, 但无法做的全局控制.
    // 支持服务端排序和分页
    manualSorting,
    manualPagination,
    rowCount, // 服务端分页必须, 所有页的总行数
    //#endregion
    ...other
  } = props;
  const enableTree = !!getSubRows;
  const enableGrouping = enableTree ? false : enableGroupingProp;

  const features = getFeatures({
    enableColumnFilters,
    enableGrouping: enableGroupingProp,
    enablePagination,
    enableSorting,
    enableExpanding: enableGrouping || enableTree,
  });

  const borderWidth = showBorder ? borderWidthProp : 0;

  const [data, setData] = useState(dataProp);

  useEffect(() => {
    setData(dataProp);
  }, [dataProp]);

  if (enableGrouping && enableTree) {
    throw new Error("数据分组和树形表格不能同时启用");
  }

  if (enableExport && enableVirtualized) {
    throw new Error("行虚拟化和导出不能同时启用");
  }
  //#region 暴露的API
  const changesRef = useRef<Changes>({
    changes: { added: [], changed: {}, deleted: [] },
    errors: {},
  });

  const setErrorRow = (params: {
    rowId: string | number;
    field: string;
    errorMsg: string;
  }) => {
    const { rowId, field, errorMsg } = params;
    if (!errorMsg) {
      delete changesRef.current.errors[rowId]?.[field];
      if (Object.keys(changesRef.current.errors[rowId] ?? {}).length === 0) {
        delete changesRef.current.errors[rowId];
      }
      return;
    }
    changesRef.current.errors[rowId] = {
      ...changesRef.current.errors[rowId],
      [field]: errorMsg,
    };
    // setData((prev) => [...prev]);
  };
  const addRow = (newRow: any) => {
    Object.keys(newRow).forEach((d) => {
      const validateRule = validate?.[d];
      const validateError = validateRule?.(newRow[d], newRow, data as any);
      if (validateError) {
        setErrorRow({
          rowId: getRowId(newRow, 0),
          field: d,
          errorMsg: validateError,
        });
      }
    });
    changesRef.current.changes.added.push(newRow);
    setData((prev) => [...prev, newRow]);
  };
  const changeRow = (
    params: CellContext<MyFeatures, any> & {
      value: any;
    },
  ) => {
    const { row, column, value } = params;
    const rowId = getRowId(row as any, 0);
    const field = (column.columnDef as AccessorKeyColumnDef<MyFeatures, any>)
      .accessorKey as string;
    const fieldDataType = getType(row.original[field]);
    if (
      row.original[field] !==
      (fieldDataType === "Number" ? Number(value) : value)
    ) {
      const validateRule = validate?.[field];
      const validateError = validateRule?.(value, row.original, data as any);
      if (!validateError) {
        setErrorRow({
          rowId: row.id,
          field: field,
          errorMsg: "",
        });
        // 如果修改的值在新增集中则直接更新新增行的字段值
        const addedRow = changesRef.current.changes.added.find(
          (d) => getRowId(d, 0) === rowId,
        );
        if (addedRow) {
          addedRow[field] = fieldDataType === "Number" ? Number(value) : value;
        } else {
          // 如果不在新增集中则加入到修改集对应id键的字段中.
          changesRef.current.changes.changed[rowId] = {
            ...changesRef.current.changes.changed[rowId],
            [field]: fieldDataType === "Number" ? Number(value) : value,
          };
        }
      } else {
        setErrorRow({
          rowId: row.id,
          field: field,
          errorMsg: validateError,
        });
      }
      setData((prev) =>
        prev.map((row) => {
          if (getRowId(row, 0) === rowId) {
            // changesRef.current.changes.changed[rowId] = {
            //   ...changesRef.current.changes.changed[rowId],
            //   [field]: fieldDataType === "Number" ? Number(value) : value,
            // };
            return {
              ...row,
              [field]: fieldDataType === "Number" ? Number(value) : value,
            };
          }
          return row;
        }),
      );
    }
  };
  const deleteRow = () => {
    const selectedRowId = table.getSelectedRowIds();

    selectedRowId.forEach((d) => {
      // 如果删除的行在新增集中则直接删除新增集中的行
      const addedRowIndex = changesRef.current.changes.added.findIndex(
        (d2) => String(getRowId(d2, 0)) === d,
      );
      if (addedRowIndex >= 0) {
        changesRef.current.changes.added.splice(addedRowIndex, 1);
      } else {
        // 如果不在新增集中则加入到删除集.
        changesRef.current.changes.deleted.push(d);
      }
    });
    table.resetRowSelection(true);
    setData((prev) =>
      prev.filter((d) => !selectedRowId.includes(String(getRowId(d, 0)))),
    );
  };
  const getChanges = () => {
    if (Object.keys(changesRef.current.errors).length) {
      throw new Error("数据表格中存在错误无法保存");
    }
    return changesRef.current.changes;
  };
  const getSelectedRowIds = (): any[] => {
    return table.getSelectedRowIds();
  };
  const getSelectedRows = (): Record<string, any>[] => {
    return table.getSelectedRowModel().flatRows.map((d) => d.original);
  };
  const getActivedRowId = (): string => {
    return table.getActivedRowId();
  };
  const getActivedRow = (): Record<string, any> => {
    return (
      table
        .getCoreRowModel()
        .flatRows.find((d) => d.id === table.getActivedRowId()) ?? {}
    );
  };
  const getState = (): Record<string, any> => {
    // 获取表当前的状态快照.
    // 切记: v9+ table.state不能准确反应表的当前状态,千万不要使用它.
    return table.store.state;
  };
  const getTable = (): Table<MyFeatures, any> => {
    return table;
  };

  useImperativeHandle(
    ref,
    () => ({
      addRow,
      changeRow,
      deleteRow,
      getChanges,
      getSelectedRowIds,
      getSelectedRows,
      getActivedRowId,
      getActivedRow,
      getState,
      getTable,
    }),
    [],
  );
  //#endregion 暴露的API

  //#region  微调列定义
  const columns = useMemo(() => {
    // 深度克隆
    const cloneColumns = klona(columnsProp) as ColumnDef<MyFeatures, any>[]; // TS只读断言为可变

    if (enableTree) {
      // 用户列中第一个定义了meta.expandable为true的列为tree的可展开列
      const expandColumnDef = flattenBy(
        cloneColumns,
        (item: any) => item.columns ?? [],
      ).find((d) => d.meta?.expandable);

      if (!expandColumnDef) {
        throw new Error(
          "启用树形表格时必须提供至少一个定义了meta.expandable为true的column",
        );
      }
      expandColumnDef.enableHiding = false;

      const oldHeaderDef = expandColumnDef.header;
      expandColumnDef.size ??= 140;
      expandColumnDef.minSize ??= 140;
      expandColumnDef.header = (cx) => {
        const { column, table } = cx;
        return (
          <>
            {enableRowSelection && !enableClickRowSelection && (
              <IndeterminateCheckbox
                className="absolute left-0.5 checkbox-sm"
                checked={
                  selectAllForAllPages
                    ? table.getIsAllRowsSelected()
                    : table.getIsAllPageRowsSelected()
                }
                indeterminate={
                  selectAllForAllPages
                    ? table.getIsSomeRowsSelected()
                    : table.getIsSomePageRowsSelected()
                }
                onChange={
                  selectAllForAllPages
                    ? table.getToggleAllRowsSelectedHandler()
                    : table.getToggleAllPageRowsSelectedHandler()
                }
              />
            )}
            <button
              type="button"
              className="btn btn-ghost btn-circle btn-xs"
              title="展开/收缩所有行"
              onClick={(ev: React.MouseEvent) => {
                ev.stopPropagation();
                table.toggleAllRowsExpanded();
              }}
            >
              {table.getIsAllRowsExpanded() ? (
                <IconChevronsRight
                  size={18}
                  className="stroke-base-content/60"
                />
              ) : (
                <IconChevronsDown
                  size={18}
                  className="stroke-base-content/60"
                />
              )}
            </button>

            {typeof oldHeaderDef === "function"
              ? oldHeaderDef(cx)
              : oldHeaderDef}
          </>
        );
      };
      const oldCellDef = expandColumnDef.cell;
      expandColumnDef.cell = (cx: CellContext<MyFeatures, any>) => {
        const { row, column, table } = cx;

        return (
          <div
            style={{
              paddingLeft: `${row.depth * 2}em`,
            }}
            className="flex items-center gap-1"
          >
            {enableRowSelection && !enableClickRowSelection && (
              <IndeterminateCheckbox
                disabled={!row.getCanSelect()}
                indeterminate={row.getIsSomeSelected()}
                checked={row.getIsSelected()}
                onChange={row.getToggleSelectedHandler()}
                onClick={(ev) => ev.stopPropagation()}
              />
            )}
            {cx.row.getCanExpand() ? (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  row.getToggleExpandedHandler()();
                }}
                className="btn btn-ghost btn-circle btn-xs"
              >
                {row.getIsExpanded() ? (
                  <IconChevronDown size={16} />
                ) : (
                  <IconChevronRight size={16} />
                )}
              </button>
            ) : (
              "\u00A0"
            )}
            {typeof oldCellDef === "function"
              ? oldCellDef(cx)
              : oldCellDef === undefined
                ? cx.getValue()
                : oldCellDef}
          </div>
        );
      };
    } else if (enableRowSelection && !enableClickRowSelection) {
      cloneColumns.unshift({
        id: "选择",
        size: 50,
        minSize: 50,
        enableHiding: false,
        header: ({ table }) => (
          <IndeterminateCheckbox
            className="checkbox-sm"
            disabled={!enableMultiRowSelection}
            checked={
              selectAllForAllPages
                ? table.getIsAllRowsSelected()
                : table.getIsAllPageRowsSelected()
            }
            indeterminate={
              selectAllForAllPages
                ? table.getIsSomeRowsSelected()
                : table.getIsSomePageRowsSelected()
            }
            onChange={
              selectAllForAllPages
                ? table.getToggleAllRowsSelectedHandler()
                : table.getToggleAllPageRowsSelectedHandler()
            }
          />
        ),
        cell: ({ row }) => (
          <div className="flex justify-center">
            <IndeterminateCheckbox
              className="rounded-sm"
              checked={row.getIsSelected()}
              disabled={!row.getCanSelect()}
              indeterminate={row.getIsSomeSelected()}
              onChange={row.getToggleSelectedHandler()}
              onClick={(ev) => ev.stopPropagation()}
            />
          </div>
        ),
      });
    }

    if (enableAutoRowNumber) {
      cloneColumns.unshift({
        id: "行号",
        size: 60,
        minSize: 60,
        header: "行号",
        cell: (cx) => (
          <span style={{ paddingLeft: `${cx.row.depth * 1}em` }}>
            {cx.row.index + 1}
          </span>
        ),
      });
    }

    return cloneColumns;
  }, [
    columnsProp,
    data,
    enableTree,
    enableRowSelection,
    selectAllForAllPages,
    enableClickRowSelection,
    enableAutoRowNumber,
    enableMultiRowSelection,
  ]);
  //#endregion 微调列定义

  //#region 根据情况预设选项中的初始状态
  const [initPinToLeft, initPinToRight] = getPinColumnId(columns);
  const getInitFinalLeftPinning = () => {
    const result: string[] = [];
    if (enableRowSelection && !enableClickRowSelection) {
      result.push("选择");
    }
    if (enableAutoRowNumber) {
      result.push("行号");
    }
    if (enableTree) {
      const firstExpandableId = flattenBy(
        columns,
        (item: any) => item.columns ?? [],
      ).find((d) => d.meta?.expandable)?.id;
      if (firstExpandableId) {
        result.push(firstExpandableId);
      }
    }
    // 分组列必须在其它固定列之后. 因为在有列头组的情况下数据分组的列头的列头组的getPinnedIndex()为-1, 从而导致getPinnedSize()方法计算时无法得知其位置.
    result.push(...initPinToLeft);
    return result;
  };

  let initialState = initialStateProp ?? {};

  // 初始列序按定义顺序列出
  // 注意: 一旦定义了state属性, 必须在state中也一并列出columnOrder属性.
  if (!initialState.columnOrder?.length) {
    initialState.columnOrder = getLeafColumns(columns).map(
      (d) => getColumnDefId(d) as string,
    );
  }

  // 初始pinned列
  if (!initialState.columnPinning?.start?.length) {
    initialState.columnPinning ??= { start: [], end: [] };
    // 按 `[复选框列]/[行号列]/[树展开列]/自定固定列` 顺序(如果有那种列的话)
    initialState.columnPinning.start = getInitFinalLeftPinning();
  }
  if (!initialState.columnPinning.end?.length) {
    initialState.columnPinning.end = initPinToRight;
  }

  //#endregion 根据情况预设选项中的初始状态

  // 更好的类型化, 但会将核心属性定义为ReadOnly
  const baseTableOptions = tableOptions({
    getRowId,
    initialState, //初始状态
    atoms, //外部状态, 优先级最高. v9推荐方式, 不推荐使用state + on*Change方式
    autoResetAll: false, // 覆盖所有功能提供`autoReset*`的选项, `autoReset*`表示当`data`属性改变时自动重置功能的状态. 如:autoResetExpanded,autoResetPageIndex
    // 默认列定义, 会和columns中每个列定义进行合并,为列定义提供缺省属性
    defaultColumn: {
      size: 140,
      minSize: 100,
      maxSize: Number.MAX_SAFE_INTEGER,
      enableCellSpanning, // 表选项的enableCellSpanning不起作用, 只有列定义的启用.
      cell: (cx) => {
        const value = cx.getValue() as any;
        const valueType = getType(value);
        const align = cx.column.columnDef.meta?.align;
        return (
          <div
            className={clsx("overflow-hidden whitespace-nowrap text-ellipsis", {
              "text-right": valueType === "Number" || align === "right",
              "text-center": valueType === "Boolean" || align === "center",
            })}
          >
            {cx.renderValue<any>()?.toString() ?? ""}
          </div>
        );
      },
      aggregatedCell: "", // 覆盖默认行为, 使分组行中不显示列的聚合值, 除非手动指定.
    },
    // 列隐藏/显示功能
    enableHiding,
    // 设置列宽调整选项
    enableColumnResizing,
    columnResizeMode,
    // 行选择
    enableRowSelection,
    enableMultiRowSelection,
    enableSubRowSelection,
    getSubRows: enableTree ? getSubRows : undefined, // 注意, 启用数据分组时不能设置该属性, 否则会有冲突.
    // 数据过滤功能
    enableFilters,
    // filterFromLeafRows: enableTree || enableGrouping ? true : false,
    filterFromLeafRows,
    // 数据分组功能
    enableGrouping,
    groupedColumnMode,
    // 数据排序功能
    enableSorting,
    enableSortingRemoval,
    enableMultiSort,
    sortDescFirst,
    // 展开功能, 树行表格和数据分组功能依赖该功能.
    enableExpanding: enableTree || enableGrouping,
    // 支持服务端排序和分页
    manualSorting,
    manualPagination,
    rowCount,
    // 用于列定义中访问表的自定义元数据
    meta: {
      addRow,
      changeRow,
      deleteRow,
      getChanges,
      getSelectedRowIds,
      getSelectedRows,
      getActivedRowId,
      getActivedRow,
      getState,
      getTable,
    },
  });

  // `@tanstack/react-table` 所有功能默认都是启用的, 除非手动禁用
  // `@tanstack/react-table` 的rowModel的处理顺序: CoreRowModel=>FilteredRowModel=>GroupedRowModel=>SortedRowModel=>ExpandedRowModel=>PaginationRowModel
  const table = useTable({
    features, // v9 必须的
    columns,
    data,
    ...filterProps(baseTableOptions), // 必须清除tableOptions中的undefined的键, 否则useReactTable会有异常情况发生.
  });

  const tableContainerRef = useRef<HTMLDivElement>(null!);
  const tableRef = useRef<HTMLTableElement>(null!);
  //#region 行虚拟化
  const estimateRowHeight = () => (size === "sm" ? 36 : 56);
  const { rows } = table.getRowModel();
  const rowVirtualizer = useVirtualizer({
    getScrollElement: () =>
      enableVirtualized ? tableContainerRef.current : null,
    count: rows.length,
    estimateSize: estimateRowHeight,
    overscan: 10,
  });
  const { getVirtualItems, getTotalSize } = rowVirtualizer;
  const virtualRows = getVirtualItems();
  const totalSize = getTotalSize();
  const paddingTop = virtualRows.length > 0 ? virtualRows[0].start || 0 : 0; // 为了保持原始滚动条的尺寸
  const paddingBottom =
    virtualRows.length > 0
      ? totalSize - (virtualRows[virtualRows.length - 1].end || 0)
      : 0; // 为了保持原始滚动条的尺寸
  //#endregion 行虚拟化

  // 是否发生了水平滚动, 固定列时可以运用效果
  const scrollingTrigger = useScrollTrigger({
    target: tableContainerRef.current,
    direction: "horizontal",
    disabled:
      table.atoms.columnPinning.get().start?.length === 0 &&
      table.atoms.columnPinning.get().end?.length === 0,
  });

  const handleRowClick = (
    e: React.MouseEvent<HTMLTableRowElement>,
    row: Row<MyFeatures, any>,
  ) => {
    onRowClick?.(e, row);
    if (
      (enableRowSelection === true ||
        (typeof enableRowSelection === "function" &&
          enableRowSelection(row))) &&
      enableClickRowSelection &&
      !row.getIsGrouped()
    ) {
      row.toggleSelected();
    }
    row.toggleActived();
  };

  const handleRowDoubleClick = (
    e: React.MouseEvent<HTMLTableRowElement>,
    row: Row<MyFeatures, any>,
  ) => {
    onRowDoubleClick?.(e, row);
  };

  return (
    <DragDropProvider
      sensors={(defaults) => [
        ...defaults.filter((sensor) => sensor !== PointerSensor),
        PointerSensor.configure({
          activationConstraints: [
            // Drag starts after the pointer moves 8px
            // new PointerActivationConstraints.Distance({ value: 8 }),
            // ...or after holding for 200ms with up to 10px tolerance
            new PointerActivationConstraints.Delay({
              value: 200,
              tolerance: 10,
            }),
          ],
        }),
      ]}
      onDragStart={(event) => {
        const { operation } = event;
        // 此事件只可得source
        const { source } = operation;
        // 保存当前列序以便拖拉取消时恢复
        // initialOrder.current = {
        //   columnOrder,
        //   data,
        // };
      }}
      onDragOver={(event) => {
        const { operation } = event;
        // 此事件source和target均可得
        const { source, target } = operation;
        if (source?.type === "column" && target?.type === "column") {
          // 列间拖动
          table.setColumnOrder((order) => move(order, event));
        } else if (source?.type === "row" && target?.type === "row") {
          // 行间拖动
          // setData((rows) => move(rows, event));
        } else if (
          source?.type === "column" &&
          target?.id === "group-drop-area"
        ) {
          // 列被拖到到分组区域
        }
      }}
      onDragEnd={(event) => {
        const { canceled, operation, ...rest } = event;
        if (canceled) {
          // table.setColumnOrder(initialOrder.current.columnOrder);
          // 行重排
          // setData(initialOrder.current.data);
        }
        // 此事件source可得但target不确定
        const { source, target } = operation;
        // 列头被放置到分组区域
        if (source && target && target.id === "group-drop-area") {
          const column = source.data;
          column.toggleGrouping();
          column.pin("start");
        }
      }}
    >
      <div
        className={clsx("data-table-root h-full flex flex-col", className)}
        {...other}
      >
        {showToolbar && (
          <div
            className={clsx(
              "data-table-toolbar navbar flex items-center bg-base-300 py-0 min-h-0 text-xs",
              slots?.toolbar,
            )}
          >
            <div className="flex-1">
              <GroupDropArea
                table={table}
                enableGrouping={enableGrouping ?? false}
                className={clsx(slots?.groupDropArea)}
              />
            </div>
            {enableExport && <ExportTable table={table} tableRef={tableRef} />}
            {enableHiding && <ColumnsVisibility table={table} />}
          </div>
        )}
        <div
          ref={tableContainerRef}
          className={clsx(
            "data-table-scroll-container bg-base-100 flex-1 overflow-auto",
            slots?.container,
          )}
          style={
            {
              "--borderWidth": `${borderWidth}px`,
            } as CSSProperties
          }
        >
          <table
            ref={tableRef}
            className={clsx(
              // relative + z-0 会创建新的堆叠上下文, 将表格内的定位元素封装在内部, 防止叠在body末尾的partal弹出元素之上.
              "data-table table z-0 rounded-none", // 移除daisyUI中table的默认圆角, 不要设置min-height, 这会最后的tr会占满剩余高度.
              // "relative", // .table 默认就是
              {
                "table-fixed": fixedLayout,
                // "table-pin-rows": enableStickyHeader,
                // "no-border": !showBorder,
                "border-x border-b border-base-content/5": showBorder,
                "table-xs": size === "xs",
                "table-sm": size === "sm",
                "table-md": size === "md",
                "table-lg": size === "lg",
                "table-xl": size === "xl",
              },
              slots?.table,
            )}
            style={{
              width: fixedLayout ? table.getTotalSize() : undefined,
            }}
          >
            {/* 用于table-layout:fixed时,多行列头宽度失效的问题 */}
            <colgroup>
              {getVisibleColumns(table).map((column) =>
                column.getIsVisible() ? (
                  <col
                    key={column.id}
                    style={{
                      width: column.getSize(),
                    }}
                  />
                ) : null,
              )}
            </colgroup>
            <thead
              // 为了使thead中的固定表头行在滚动时不会被tbody中的行盖住
              className={clsx("bg-base-200", {
                "sticky top-0 z-2": enableStickyHeader,
              })}
            >
              {table.getHeaderGroups().map((headerGroup) => (
                <tr key={headerGroup.id}>
                  {headerGroup.headers.map((header, index) => (
                    <HeaderCell
                      key={header.id}
                      header={header}
                      table={table}
                      index={index}
                      enableColumnReorder={enableColumnReorder}
                      enableColumnResizing={enableColumnResizing}
                      enableGrouping={enableGrouping}
                      showHeader={showHeader}
                      debouncedWait={debouncedWait}
                      scrollingTrigger={scrollingTrigger}
                      initPins={[getInitFinalLeftPinning(), initPinToRight]}
                    />
                  ))}
                </tr>
              ))}
            </thead>
            <tbody
              // 创建一个新的层叠上下文
              className="relative z-0"
            >
              {table.getRowModel().rows.length === 0 && (
                <tr>
                  <td
                    colSpan={table.getVisibleLeafColumns().length}
                    className="text-center bg-base-100"
                  >
                    无数据
                  </td>
                </tr>
              )}
              {enableVirtualized ? (
                <>
                  {paddingTop > 0 && (
                    <tr>
                      <td style={{ height: `${paddingTop}px` }} />
                    </tr>
                  )}
                  {virtualRows.map((virtualRow) => {
                    const row = table.getRowModel().rows[virtualRow.index];
                    return (
                      <tr
                        key={row.id}
                        onClick={(e) => handleRowClick(e, row)}
                        onDoubleClick={(e) => handleRowDoubleClick(e, row)}
                        className={
                          clsx({
                            "hover:*:bg-base-200": rowHighlightOnHover,
                            selected: row.getIsSelected(),
                            /* 
                            行激活时的单元格背景色,不能直接设置tr的背景色,因为td有背景色,它会覆盖在tr之上
                            行激活只在多选时有用, 单选时直接使用行选择, 与行点击选择的区别是单选行可以反选, 而激活行不能反激活.
                            为防止与行点击单选的样式冲突, 没有为激活行设置默认样式, 开发者可以在多选时手动为激活的行设置样式. 如:
                            方式1: 通过CSS样式
                              .data-table.table tr.actived td {
                                @apply bg-info text-info-content;
                              }
                            方式2: 通过DataTable组件的className属性设置
                              <DataTable
                                className="[&&_tr.actived_td]:bg-info [&&_tr.actived_td]:text-info-content"
                              />
                          */
                            actived: row.getIsActived(),
                          }) || undefined
                        }
                      >
                        {row.getVisibleCells().map((cell, index) => (
                          <BodyCell
                            key={cell.id}
                            cell={cell}
                            table={table}
                            enableGrouping={enableGrouping}
                            scrollingTrigger={scrollingTrigger}
                            changesRef={changesRef}
                            showBorder={showBorder}
                          />
                        ))}
                      </tr>
                    );
                  })}
                  {paddingBottom > 0 && (
                    <tr>
                      <td style={{ height: `${paddingBottom}px` }} />
                    </tr>
                  )}
                </>
              ) : (
                table.getRowModel().rows.map((row) => (
                  <tr
                    key={row.id}
                    onClick={(e) => handleRowClick(e, row)}
                    onDoubleClick={(e) => handleRowDoubleClick(e, row)}
                    className={
                      clsx({
                        "hover:*:bg-base-200": rowHighlightOnHover,
                        selected: row.getIsSelected(),
                        actived: row.getIsActived(),
                      }) || undefined
                    }
                  >
                    {row.getVisibleCells().map((cell, index) => (
                      <BodyCell
                        key={cell.id}
                        cell={cell}
                        table={table}
                        enableGrouping={enableGrouping}
                        scrollingTrigger={scrollingTrigger}
                        changesRef={changesRef}
                        showBorder={showBorder}
                      />
                    ))}
                  </tr>
                ))
              )}
            </tbody>
            {table
              .getFooterGroups()[0]
              .headers.some((d) => d.column.columnDef.footer) && (
              <tfoot className={clsx("bg-base-200", "sticky bottom-0 z-1")}>
                {table
                  .getFooterGroups()
                  .slice(0, 1)
                  .map((footerGroup) => (
                    <tr key={footerGroup.id}>
                      {footerGroup.headers.map((header) => (
                        <FooterCell
                          key={header.id}
                          header={header}
                          table={table}
                          scrollingTrigger={scrollingTrigger}
                        />
                      ))}
                    </tr>
                  ))}
              </tfoot>
            )}
          </table>
        </div>
        {enablePagination && <TablePagination table={table} />}
      </div>
    </DragDropProvider>
  );
}
