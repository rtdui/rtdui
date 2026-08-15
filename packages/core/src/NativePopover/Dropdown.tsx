import clsx from "clsx";
import { useNativePopoverContext } from "./context";

export interface DropdownProps extends React.ComponentProps<"div"> {}

export function Dropdown(props: DropdownProps) {
  const { style, ...other } = props;

  const ctx = useNativePopoverContext();
  const { popoverId, anchorName } = ctx;

  const _id = popoverId;

  return (
    <div
      {...other}
      id={_id}
      popover="auto" // 声明为popover
      className={clsx("dropdown", "bg-base-100 rounded-box shadow-sm")}
      style={
        {
          ...style,
          positionAnchor: anchorName, // popover定位到锚点
          positionTry: "flip-block,flip-inline,flip-block flip-inline", // 尝试位置自动调整
        } as React.CSSProperties
      }
    />
  );
}
