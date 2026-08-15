import { Popover } from "../../Popover";
import { type TargetProps } from "../../Popover/Target";
import { isReactElement } from "../../utils";

export interface ComboboxDropdownTargetProps extends TargetProps {}

export function ComboboxDropdownTarget(props: ComboboxDropdownTargetProps) {
  const { children, ...other } = props;

  if (!isReactElement(children)) {
    throw new Error(
      "Combobox.DropdownTarget component children should be an element or a component that accepts ref. Fragments, strings, numbers and other primitive values are not supported",
    );
  }

  return <Popover.Target {...other}>{children}</Popover.Target>;
}
