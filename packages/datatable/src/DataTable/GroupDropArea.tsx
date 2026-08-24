import clsx from "clsx";
import type { Table } from "@tanstack/react-table";
import { useDroppable } from "@dnd-kit/react";
import { CloseButton } from "@rtdui/core";
import type { MyFeatures } from "./features/getFeatures";

export interface GroupDropAreaProps {
  table: Table<MyFeatures, any>;
  enableGrouping: boolean;
  className: string;
}
export function GroupDropArea(props: GroupDropAreaProps) {
  const { table, enableGrouping, className } = props;
  // const { getState } = table;
  // const { grouping } = getState();

  const { isDropTarget, ref } = useDroppable({
    id: "group-drop-area",
    accept: "column",
    disabled: !enableGrouping,
  });

  const handleCloseClick = (columnId: string) => {
    const column = table.getColumn(columnId)!;
    column.toggleGrouping();
    column.pin(false);
  };

  return enableGrouping ? (
    <div
      ref={ref}
      className={clsx("w-full h-full flex items-center gap-1", className)}
    >
      {table.atoms.grouping.get().map((columnId: any) => {
        return (
          <div
            key={columnId}
            className="rounded-full bg-base-200 flex items-center pl-3 pr-1 mr-1"
          >
            {columnId}
            <CloseButton size="xs" onClick={() => handleCloseClick(columnId)} />
          </div>
        );
      })}
      <div
        className={clsx("flex-1 opacity-40", {
          "opacity-100": isDropTarget,
        })}
      >
        拖拉列头到此进行分组
      </div>
    </div>
  ) : null;
}
