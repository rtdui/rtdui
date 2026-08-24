import clsx from "clsx";
import { flexRender } from "@tanstack/react-table";
import type { Table, Header } from "@tanstack/react-table";
import {
  shouldElevationLeft,
  shouldIgnoreSticky,
  shouldElevationRight,
} from "./utils";
import type { MyFeatures } from "./features/getFeatures";

export interface FooterCellProps {
  header: Header<MyFeatures, any>;
  table: Table<MyFeatures, any>;
  scrollingTrigger: boolean;
}
export function FooterCell(props: FooterCellProps) {
  const { header, table, scrollingTrigger } = props;
  const { column } = header;

  const isStickyLeft =
    column.getIsPinned() === "start" && !shouldIgnoreSticky(header);
  const isStickyRight =
    column.getIsPinned() === "end" && !shouldIgnoreSticky(header);
  const isSticky = isStickyLeft || isStickyRight;

  return (
    <th
      className={clsx(
        "bg-base-200",
        "border-t-0", // 因此dasyui默认的表脚上边框
        "not-last:border-r border-r-base-300",
        {
          // 只有最后一个冻结列应用强调效果, 用伪元素的框阴影实现
          "elevation-left-scrollOffset before:pointer-events-none before:absolute before:top-0 before:-bottom-px before:right-0 before:w-7 before:translate-x-full before:z-1 before:inset-shadow-[10px_0_8px_-8px] before:inset-shadow-black/6":
            shouldElevationLeft(table, column) &&
            !shouldIgnoreSticky(header) &&
            scrollingTrigger,
          // 只有第一个右侧冻结列应用强调效果, 用伪元素的框阴影实现
          "elevation-right-scrollOffset before:pointer-events-none before:absolute before:top-0 before:-bottom-px before:left-0 before:w-7 before:-translate-x-full before:z-1 before:inset-shadow-[-10px_0_8px_-8px] before:inset-shadow-black/6":
            shouldElevationRight(table, column) &&
            !shouldIgnoreSticky(header) &&
            scrollingTrigger,
          placeholder: header.isPlaceholder,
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
        : flexRender(column.columnDef.footer, header.getContext())}
    </th>
  );
}
