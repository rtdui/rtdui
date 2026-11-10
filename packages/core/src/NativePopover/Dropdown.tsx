import clsx from "clsx";
import { useNativePopoverContext } from "./context";
import { type PolymorphicComponentProps } from "../Polymorphic";
import { useMergedRef } from "@rtdui/hooks";

export interface DropdownOwnProps {}

// Merge own props with others inherited from the underlying element type
export type DropdownProps<E extends React.ElementType> =
  PolymorphicComponentProps<E, DropdownOwnProps>;

// An HTML tag or a different React component can be rendered by default
const defaultElement = "div";

export function Dropdown<E extends React.ElementType = typeof defaultElement>(
  props: DropdownProps<E>,
) {
  const {
    as: Component = defaultElement,
    ref,
    popover,
    className,
    style,
    ...other
  } = props;

  const ctx = useNativePopoverContext();
  const { popoverId, popoverRef, anchorName } = ctx;
  const _popover = popover ?? ctx.popover ?? "auto";
  const mergedRef = useMergedRef(ref, popoverRef);

  return (
    <Component
      {...other}
      ref={mergedRef}
      id={popoverId}
      popover={_popover} // 声明为popover
      className={clsx(
        "dropdown",
        "bg-base-100 rounded-box shadow-sm",
        className,
      )}
      style={{
        ...style,
        positionAnchor: anchorName, // popover定位到锚点
        positionArea: "bottom span-inline-end",
        positionTry: "flip-block,flip-inline,flip-block flip-inline", // 尝试位置自动调整
        insetBlock: "4px", // 相对于锚点位置的偏移量
      }}
    />
  );
}
