import clsx from "clsx";
import { useId } from "react";
import { usePopoverContext } from "../context";
import type { ListItem } from "./types";
import { useListItem } from "@floating-ui/react";

export interface NavigableListItemProps extends React.ComponentProps<"div"> {
  item: ListItem;
}
export function NavigableListItem(props: NavigableListItemProps) {
  const { item, onClick, onKeyDown, children, className, ...other } = props;

  const { ref, index } = useListItem();

  const ctx = usePopoverContext();
  const id = useId();

  const isActive = ctx.activeIndex === index;
  const isSelected = ctx.selectedItems.some((d) => d.value === item.value);

  // Handle pointer select.
  // keyboard select by input's onKeyDown handle
  const handleClick = (
    ev: React.MouseEvent<HTMLDivElement>,
    item: ListItem,
  ) => {
    if (item.disabled) {
      return;
    }
    if (ctx.role === "combobox") {
      // 输入框恢复焦点, 对于tabindex为-1的元素上点击仍会转移焦点。
      (ctx.refs.domReference.current as HTMLElement)?.focus();
    }
    ctx.handleSelect(item);
    onClick?.(ev);
  };

  return (
    <div
      ref={ref}
      role="option"
      id={id}
      aria-selected={isSelected && isActive}
      aria-disabled={item.disabled}
      tabIndex={isActive ? 0 : -1}
      {...ctx.getItemProps({
        ...other,
        onClick(ev) {
          handleClick(ev as React.MouseEvent<HTMLDivElement>, item);
        },
      })}
      className={clsx(
        "text-nowrap w-full text-left py-1.5 px-2 rounded-md text-sm focus:outline-0",
        {
          "[&&]:pl-5": ctx.withCheckIcon,
          "bg-base-300": isActive && !item.disabled,
          "text-black/30": item.disabled,
          "relative font-bold before:content-['✓'] before:absolute before:left-1":
            isSelected && ctx.withCheckIcon,
        },
        className,
      )}
    >
      {item.label}
    </div>
  );
}
