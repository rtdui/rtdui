import clsx from "clsx";
import { flexRender } from "@tanstack/react-table";
import type { Cell, AccessorKeyColumnDef, Table } from "@tanstack/react-table";
import { IconChevronDown, IconChevronRight } from "@tabler/icons-react";
import { getType } from "@rtdui/core";
import { useDragOperation } from "@dnd-kit/react";
import { shouldElevationLeft, shouldElevationRight } from "./utils";
import type { MyFeatures } from "./features/getFeatures";

export interface BodyCellProps {
  enableGrouping: boolean;
  cell: Cell<MyFeatures, any>;
  table: Table<MyFeatures, any>;
  scrollingTrigger: boolean;
  changesRef: React.RefObject<any>;
  showBorder?: boolean;
}
export function BodyCell(props: BodyCellProps) {
  const {
    cell,
    table,
    scrollingTrigger,
    enableGrouping,
    changesRef,
    showBorder = false,
  } = props;

  const { source, target } = useDragOperation();
  //  the calling component re-renders only when source or target actually changes — not on every pointer move.
  const isDragging = source && source.id === cell.column.id;

  const { row, column } = cell.getContext();

  const hasError =
    changesRef.current?.errors?.[row.id]?.[
      (column.columnDef as AccessorKeyColumnDef<MyFeatures, any>)?.accessorKey
    ];

  const cellDataType = getType(row.getValue(column.id));
  const isStickyLeft = column.getIsPinned() === "start";
  const isStickyRight = column.getIsPinned() === "end";
  const isSticky = isStickyLeft || isStickyRight;

  const TableCell = isSticky ? "th" : "td";

  const rowSpan = cell.getRowSpan(); // 列定义中`enableCellSpanning`未启用时永远为1

  return cell.getIsCovered() ? null : (
    <TableCell
      rowSpan={rowSpan}
      className={clsx(
        "bg-base-100",
        "font-normal",
        "not-last:border-r not-last:border-r-transparent",
        {
          "[&&&]:not-last:border-base-content/5": showBorder,
          // 只有最后一个左侧冻结列应用强调效果, 用伪元素的框阴影实现
          "elevation-left-scrollOffset before:pointer-events-none before:absolute before:top-0 before:-bottom-px before:right-0 before:w-7 before:translate-x-full before:z-1 before:inset-shadow-[10px_0_8px_-8px] before:inset-shadow-black/6":
            shouldElevationLeft(table, column) && scrollingTrigger,
          // 只有第一个右侧冻结列应用强调效果, 用伪元素的框阴影实现
          "elevation-right-scrollOffset before:pointer-events-none before:absolute before:top-0 before:-bottom-px before:left-0 before:w-7 before:-translate-x-full before:z-1 before:inset-shadow-[-10px_0_8px_-8px] before:inset-shadow-black/6":
            shouldElevationRight(table, column) && scrollingTrigger,
          "outline outline-error -outline-offset-2": hasError,
          "text-right slashed-zero tabular-nums": cellDataType === "Number",
          "opacity-50": isDragging,
          placeholder: cell.getIsPlaceholder(),
        },
      )}
      title={hasError || undefined}
      style={{
        // width: column.getSize(),
        position: isSticky ? "sticky" : undefined,
        left: isStickyLeft ? column.getStart("start") : undefined,
        right: isStickyRight ? column.getAfter("end") : undefined,
        zIndex: isSticky ? 1 : undefined,
      }}
    >
      {cell.getIsGrouped() ? (
        // 如果是分组单元格则添加展开按钮
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={row.getToggleExpandedHandler()}
            className="btn btn-ghost btn-circle btn-xs"
          >
            {row.getIsExpanded() ? (
              <IconChevronDown size={16} />
            ) : (
              <IconChevronRight size={16} />
            )}
          </button>
          {flexRender(column.columnDef.cell, cell.getContext())} (
          {row.subRows.length})
        </div>
      ) : enableGrouping && cell.getIsAggregated() ? (
        // 如果是聚合的单元格
        flexRender(column.columnDef.aggregatedCell, cell.getContext())
      ) : cell.getIsPlaceholder() ? null : ( // For cells with repeated values, render null, Otherwise just render the regular cell
        flexRender(column.columnDef.cell, cell.getContext())
      )}
    </TableCell>
  );
}
