import clsx from "clsx";
import { Popover } from "../Popover/Popover";
import type {
  TransitionDuration,
  TransitionType,
} from "../Transition/transitions";
import type { ThemeSemanticColor } from "../theme.types";
import { type Placement } from "../Popover";
import { cloneElement } from "react";

export interface TooltipProps {
  tip?: string;
  color?: ThemeSemanticColor;
  /** 气泡提示的显示位置 */
  placement?: Placement;
  className?: string;
  children: React.JSX.Element;
  /** 过渡属性
   * @default "fade"
   */
  transition?: TransitionType;
  /** 过渡时间
   * @default 250
   */
  transitionDuration?: TransitionDuration;
  transitionTimingFunction?: string;
}
export function Tooltip(props: TooltipProps) {
  const {
    tip,
    color = "neutral",
    placement = "top",
    transition,
    className,
    children,
    ...other
  } = props;

  return (
    <Popover
      {...other}
      withArrow
      placement={placement}
      openByHover
      dropdownBgColor={color}
      transitionProps={{ transition }}
    >
      <Popover.Target>
        {(ref, events) =>
          cloneElement(children, {
            ref,
            ...events,
          })
        }
      </Popover.Target>
      <Popover.Dropdown className={clsx("px-2 py-1 text-sm", className)}>
        {tip}
      </Popover.Dropdown>
    </Popover>
  );
}
