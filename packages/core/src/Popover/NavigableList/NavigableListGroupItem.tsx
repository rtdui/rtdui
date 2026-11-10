import clsx from "clsx";
import type { ListObjectGroupItem } from "./types";
import { NavigableListItem } from "./NavigableListItem";

export interface NavigableListGroupItemProps {
  item: ListObjectGroupItem;
}
export function NavigableListGroupItem(props: NavigableListGroupItemProps) {
  const { item } = props;

  return (
    <>
      <div
        className="text-gray-400 py-1.5 px-1 flex items-center gap-1.5 after:flex-1 after:h-px after:border-t after:border-base-300"
        data-group-item
      >
        {item.group}
      </div>
      {item.items.map((d) => {
        return <NavigableListItem key={d.value} item={d} />;
      })}
    </>
  );
}
