import clsx from "clsx";
import {
  IconCaretUpFilled,
  IconCaretDownFilled,
  IconPin,
  IconPinnedFilled,
} from "@tabler/icons-react";
import { flexRender } from "@tanstack/react-table";
import type { Header, Table } from "@tanstack/react-table";
import { useSortable } from "@dnd-kit/react/sortable";
import { Feedback } from "@dnd-kit/dom";
import { RestrictToHorizontalAxis } from "@dnd-kit/abstract/modifiers";
import {
  shouldElevationLeft,
  shouldIgnoreSticky,
  shouldElevationRight,
} from "./utils";
import { FilterEditor } from "./FilterEditor";
import { FilterList } from "./FilterList";
import type { MyFeatures } from "./features/getFeatures";

export interface HeaderCellProps {
  enableColumnReorder: boolean;
  enableColumnResizing: boolean;
  enableGrouping: boolean;
  showHeader: boolean;
  debouncedWait: number;
  header: Header<MyFeatures, any>;
  table: Table<MyFeatures, any>;
  index: number;
  scrollingTrigger: boolean;
  /**
   * 初始的pin列的二元元组
   * 格式: [lefts,rights]
   */
  initPins?: [string[], string[]];
}
export function HeaderCell(props: HeaderCellProps) {
  const {
    header,
    table,
    index,
    enableColumnReorder,
    enableColumnResizing,
    enableGrouping,
    showHeader,
    debouncedWait,
    scrollingTrigger,
    initPins,
  } = props;
  const { column } = header;

  const canDrag =
    showHeader && // 显示表头
    enableColumnReorder && // 启用列序调整
    !header.isPlaceholder && // 非占位列头
    !column.getIsPinned() && // 非固定列
    column.columns.length === 0 && // 非列组
    column.getIsVisible(); // 可见的
  const canDrop = true;

  const { ref, handleRef, isDragging } = useSortable({
    id: header.column.id,
    index,
    type: "column",
    accept: "column",
    modifiers: enableGrouping ? undefined : [RestrictToHorizontalAxis], // 如果能拖到到分组区域, 不能限制到水平轴
    disabled: {
      draggable: !canDrag,
      droppable: !canDrop,
    },
    plugins: [
      Feedback.configure({
        feedback: "clone",
      }),
    ],
    data: header.column,
  });

  const isStickyLeft =
    column.getIsPinned() === "start" && !shouldIgnoreSticky(header);
  const isStickyRight =
    column.getIsPinned() === "end" && !shouldIgnoreSticky(header);
  const isSticky = isStickyLeft || isStickyRight;

  return (
    <th
      ref={ref}
      className={clsx(
        "group p-1",
        "bg-base-200",
        "not-last:border-r border-base-content/5",
        {
          // 只有最后一个左侧冻结列应用强调效果, 用伪元素的框阴影实现
          "elevation-left-scrollOffset before:pointer-events-none before:absolute before:top-0 before:-bottom-px before:right-0 before:w-7 before:translate-x-full before:z-1 before:inset-shadow-[10px_0_8px_-8px] before:inset-shadow-black/6":
            shouldElevationLeft(table, column) &&
            !shouldIgnoreSticky(header) &&
            scrollingTrigger,
          // 只有第一个右侧冻结列应用强调效果, 用伪元素的框阴影实现
          "elevation-right-scrollOffset before:pointer-events-none before:absolute before:top-0 before:-bottom-px before:left-0 before:w-7 before:-translate-x-full before:z-1 before:inset-shadow-[-10px_0_8px_-8px] before:inset-shadow-black/6":
            shouldElevationRight(table, column) &&
            !shouldIgnoreSticky(header) &&
            scrollingTrigger,
          "opacity-50": isDragging,
          // "translate-1": isDropping,
          placeholder: header.isPlaceholder,
          "py-0 border-0": !showHeader,
        },
      )}
      colSpan={header.colSpan > 1 ? header.colSpan : undefined}
      style={{
        // width: header.getSize(),
        position: isSticky ? "sticky" : "relative",
        left: isStickyLeft ? column.getStart("start") : undefined,
        right: isStickyRight ? column.getAfter("end") : undefined,
        zIndex: isSticky ? 1 : undefined,
      }}
    >
      {header.isPlaceholder
        ? null
        : showHeader && (
            <div
              className={clsx(
                "select-none flex items-center justify-center relative",
              )}
            >
              <div
                ref={handleRef}
                className={clsx("flex items-center justify-center", {
                  "cursor-pointer": canDrag,
                })}
              >
                {flexRender(column.columnDef.header, header.getContext())}
              </div>

              {/* 针对非组列, 附加工具集 */}
              {column.columns.length === 0 && (
                <div
                  className={clsx(
                    "columnhead-toolbar flex items-center justify-center gap-0.5 opacity-0 group-hover:opacity-100",
                    {
                      "opacity-100":
                        column.getIsSorted() ||
                        column.getFilterValue() ||
                        column.getIsPinned() === "start",
                    },
                  )}
                >
                  {column.getCanSort() && (
                    <div
                      className={clsx(
                        "sortings relative w-3.5 opacity-0 group-hover:opacity-100",
                        {
                          "opacity-100": column.getIsSorted(), //已排序状态强制显示
                        },
                      )}
                      title="排序"
                      onClick={column.getToggleSortingHandler()}
                    >
                      <IconCaretUpFilled
                        size={14}
                        className={clsx("absolute -top-2", {
                          "fill-info": column.getIsSorted() === "asc",
                        })}
                      />
                      <IconCaretDownFilled
                        size={14}
                        className={clsx("absolute -top-0.75", {
                          "fill-info": column.getIsSorted() === "desc",
                        })}
                      />
                      {column.getSortIndex() > 0 && (
                        <sub className="absolute left-3 top-1">
                          {column.getSortIndex() + 1}
                        </sub>
                      )}
                    </div>
                  )}
                  {column.getCanFilter() && (
                    <div
                      className={clsx(
                        "filter-list relative opacity-0 group-hover:opacity-100",
                        {
                          "opacity-100": column.getFilterValue(),
                        },
                      )}
                      title="筛选"
                    >
                      {column.getCanFilter() &&
                        column.columnDef.meta?.showFilterList && (
                          <FilterList
                            table={table}
                            column={column}
                            debouncedWait={debouncedWait}
                          />
                        )}
                    </div>
                  )}
                  {column.getCanPin() && (
                    <div
                      className={clsx(
                        "pin-left relative opacity-0 group-hover:opacity-100",
                        {
                          "opacity-100": column.getIsPinned(),
                          "pointer-events-none": initPins
                            ?.flat()
                            .includes(column.id),
                        },
                      )}
                      title="固定"
                      onClick={() => {
                        if (column.getIsPinned()) {
                          // 复原
                          column.pin(false);
                        } else {
                          column.pin("start");
                        }
                      }}
                    >
                      {!initPins?.flat().includes(column.id) &&
                        (column.getIsPinned() ? (
                          <IconPinnedFilled
                            size={14}
                            color="var(--color-info)"
                            className="translate-y-0.5"
                          />
                        ) : (
                          <IconPin size={14} className="translate-y-0.5" />
                        ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
      {enableColumnResizing && showHeader && (
        <div
          onMouseDown={header.getResizeHandler()}
          onTouchStart={header.getResizeHandler()}
          className={clsx(
            "resizer",
            "absolute z-1 top-0 bottom-0 right-0 w-0.75 bg-info/20 opacity-0 cursor-col-resize select-none touch-none",
            "hover:opacity-100",
            {
              "resizing opacity-100 cursor-col-resize": column.getIsResizing(),
            },
          )}
        />
      )}
      {column.getCanFilter() && column.columnDef.meta?.showFilterEditor && (
        <FilterEditor
          table={table}
          column={column}
          debouncedWait={debouncedWait}
        />
      )}
    </th>
  );
}
