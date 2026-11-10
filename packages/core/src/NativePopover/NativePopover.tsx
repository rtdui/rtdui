import { useId } from "@rtdui/hooks";
import { NativePopoverContext } from "./context";
import { Target } from "./Target";
import { Dropdown } from "./Dropdown";
import { useRef } from "react";

/*
 * Popover的同义词: 弹出框(popup,popover)、下列框(dropdown)、覆盖框(overlay)、非模态对话框(non-modal dialogs)
 * HTML Popover API 需要Chrome 114+, Safari 17+, Safari on iOS 18.3+支持, 局限性: 无自适应位置的箭头, 这对于tooltip这类就不适用了
 * HTML 元素的`popover`特性支持"auto","hint"和"manual": 
 * 
 * 显示Popover的方式:
 * - JS方式: popoverEl.showPopover()/togglePopover()
 * - command为"show-popover"/"toggle-popover"的button, 如: <button commandfor="popover_id" command="show-popover">
 * - 指定了popovertarget特性的button或type="button"的input, 如: <button popovertarget="popover_id">
 * 
    <button
      style="anchor-name:--anchor-1"  ────────────────╮
      popovertarget="popover-1"   ───────╮            │
    >Button</button>                Unique ID         │
                                         │            │
    <div popover                         │      Positions this dropdown relative to this button
      id="popover-1"   ──────────────────╯            │
      style="position-anchor:--anchor-1"  ────────────╯
    >Content</div>
*/

export interface NativePopoverProps {
  /**
   * HTML `popover` attribute value
   *
   * 浏览器自动维护着两个独立的弹出栈：auto栈和hint栈。当popover显示时会将其推入相应的栈; 当它被隐藏后，浏览器会沿着该堆栈返回，先关闭该堆栈上的任何后代弹出。  
   * 由于两个栈是独立的，对一个栈的操作不会自动影响另一个。但对于hint,浏览器支持度还不高.  
   * 取值:
   * - auto和hint: 可点击外部自动关闭"light dismiss"(轻型消除) 或按"ESC"键关闭. 一次只能显示一种auto/hint型的popover
   * - manual: 浏览器不会自动管理manual型的popover, 只能通过JS(hidePopover()或togglePopover()) 或command为"hide-popover"/"toggle-popover"的button关闭. 可以显示同时多个独立popover
   *  @default "auto"
   */
  popover?: "auto" | "manual" | "hint";
  initShow?: boolean;
  children: [React.JSX.Element, React.JSX.Element];
}

/**
 * 基于HTML Popover API实现的弹出框  
 * 该组件的局限性:
 * 1. 想要自动定位到锚点
 *    - 要么只使用指定了`popoverTarget`特性的button, 灵活性不高, 比如应用到tooltip
 *    - 要么使用CSS的`position-*`, 需要较新的浏览器版本
 * 2. 无法应用自适应位置的箭头, 对于tooltip这类就不适用了
 */
export function NativePopover(props: NativePopoverProps) {
  const { popover, initShow = false, children } = props;

  const popoverId = useId();
  const anchorName = `--${useId()}`;

  const popoverRef = useRef<HTMLElement>(null);

  return (
    <NativePopoverContext
      value={{ popoverId, anchorName, initShow, popover, popoverRef }}
    >
      {children}
    </NativePopoverContext>
  );
}

NativePopover.Target = Target;
NativePopover.Dropdown = Dropdown;
