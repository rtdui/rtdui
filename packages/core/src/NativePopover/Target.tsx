import { useEffect, useRef } from "react";
import { useNativePopoverContext } from "./context";
import { useMergedRef } from "@rtdui/hooks";
import { type PolymorphicComponentProps } from "../Polymorphic";
import { Button } from "../Button";

export interface TargetOwnProps {
  /**
   * show on hover
   * @default false
   */
  showByHover?: boolean;
}

// Merge own props with others inherited from the underlying element type
export type TargetProps<E extends React.ElementType> =
  PolymorphicComponentProps<E, TargetOwnProps>;

// An HTML tag or a different React component can be rendered by default
const defaultElement = Button;

export function Target<E extends React.ElementType = typeof defaultElement>(
  props: TargetProps<E>,
) {
  const {
    as: Component = defaultElement,
    ref,
    showByHover,
    onMouseEnter,
    onMouseLeave,
    onClick,
    style,
    ...other
  } = props;

  const innerRef = useRef<HTMLElement>(null);
  const mergedRef = useMergedRef(ref, innerRef);

  const ctx = useNativePopoverContext();
  const { popoverId, popoverRef, anchorName, initShow } = ctx;

  // 注意不能使用pointerEnter和pointerLeave事件
  // 因为在移动端, pointerEnter和pointerLeave事件是在一个触击动作内触发的. 这就会导致显示后立即消失.
  // 而MouseLeave事件则是在另一个触击动作发生时才会被触发. 这就在移动端达到了类似"light dismissed"的效果(外部点击消失)
  const handleMouseEnter = (ev: React.MouseEvent<any>) => {
    if (showByHover) {
      popoverRef?.current?.showPopover();
    }
    onMouseEnter?.(ev);
  };
  const handleMouseLeave = (ev: React.MouseEvent<any>) => {
    if (showByHover) {
      popoverRef?.current?.hidePopover();
    }
    onMouseLeave?.(ev);
  };

  const handleClick = (ev: React.MouseEvent<any>) => {
    const isIntrinsic = (innerRef.current as HTMLButtonElement)
      ?.popoverTargetElement;
    if (!isIntrinsic) {
      popoverRef?.current?.togglePopover();
    } else if (showByHover) {
      ev.preventDefault();
    }
    onClick?.(ev);
  };

  useEffect(() => {
    if (initShow) {
      innerRef.current?.click();
    }
  }, [initShow]);

  return (
    <Component
      {...other}
      ref={mergedRef}
      popoverTarget={popoverId} // 只有button或type="button"的input元素有效, 因为只在这些元素的click的默认行为中执行
      onClick={handleClick} // 这里为任意元素的click事件中添加切换popover显隐的功能
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={{ ...style, anchorName }}
    />
  );
}
