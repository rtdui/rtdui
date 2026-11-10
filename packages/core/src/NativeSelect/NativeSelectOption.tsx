import type {
  ListItem,
  ListObjectGroupItem,
} from "../Popover/NavigableList/types";
import { isObjectGroupItem } from "../Popover/NavigableList/utils";

export interface NativeSelectOptionProps {
  item: ListItem | ListObjectGroupItem;
}

export function NativeSelectOption(props: NativeSelectOptionProps) {
  const { item } = props;
  if (isObjectGroupItem(item)) {
    const subItems = item.items.map((d) => (
      <NativeSelectOption key={d.value} item={d} />
    ));
    return <optgroup label={item.group}>{subItems}</optgroup>;
  } else {
    const { value, label, disabled, ...others } = item;

    return (
      <option key={value} value={value} disabled={disabled}>
        {label}
      </option>
    );
  }
}
