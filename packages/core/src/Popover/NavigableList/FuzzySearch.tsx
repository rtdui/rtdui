import type { ListItem, ParsedListData } from "./types";
import { Input, type InputOwnProps } from "../../Input";
import { usePopoverContext } from "../context";
import clsx from "clsx";

export interface FuzzySearchProps
  extends InputOwnProps, Omit<React.ComponentProps<"input">, "color" | "size"> {
  items: ParsedListData;
  /** index参数表示的是展平后的数组中的索引号 */
  onSearchResult?: (index: number | null, item: ListItem) => void;
}

export function FuzzySearch(props: FuzzySearchProps) {
  const { items, onSearchResult, className, ...other } = props;

  const ctx = usePopoverContext();

  const handleChange = (ev: React.ChangeEvent<HTMLInputElement>) => {
    const search = ev.target.value;
    ctx.setSearchValue(search);
    ctx.setActiveIndex(0);
  };

  const handleInputKeydown = (ev: React.KeyboardEvent<HTMLInputElement>) => {
    if (
      ev.key === "Enter" &&
      ctx.activeIndex != null &&
      ctx.filteredFlatedData[ctx.activeIndex]
    ) {
      const activeItem = ctx.filteredFlatedData[ctx.activeIndex];
      ctx.handleSelect(activeItem);
    }
  };

  return (
    <div className="px-2 pt-1">
      <Input
        tabIndex={-1}
        placeholder="Search ..."
        {...other}
        className={clsx("w-full", className)}
        onChange={handleChange}
        onKeyDown={handleInputKeydown}
      />
    </div>
  );
}
