import clsx from "clsx";
import { FloatingList } from "@floating-ui/react";
import { usePopoverContext } from "../context";
import { NavigableListItem } from "./NavigableListItem";
import { NavigableListGroupItem } from "./NavigableListGroupItem";
import { FuzzySearch } from "./FuzzySearch";
import { isGroupItem } from "./utils";

export interface NavigableListProps extends React.ComponentProps<"div"> {
  searchable?: boolean;
}
/** 基于floatUI的useListNavigation实现可键盘导航的列表*/
export function NavigableList(props: NavigableListProps) {
  const { searchable, className, ...other } = props;

  const ctx = usePopoverContext();

  return (
    <FloatingList elementsRef={ctx.listRef}>
      {searchable && <FuzzySearch items={ctx.filteredData} />}
      {/* iOS输入框焦点时会升起键盘, 同时将输入滚动至中上方, 为防止被键盘遮挡, 最大高度220为最佳。 */}
      <div className={clsx("p-2 max-h-55 overflow-auto", className)}>
        {ctx.filteredData.map((d) => {
          if (isGroupItem(d)) {
            return <NavigableListGroupItem key={d.group} item={d} />;
          }
          return <NavigableListItem key={d.value} item={d} />;
        })}
      </div>
    </FloatingList>
  );
}
