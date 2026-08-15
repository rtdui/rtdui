import { useId } from "@rtdui/hooks";
import { NativePopoverContext } from "./context";
import { AnchorButton } from "./AnchorButton";
import { Dropdown } from "./Dropdown";

/*
 * Popover的同义词: 弹出框(popup,popover)、下列框(dropdown)、覆盖框(overlay)、非模态对话框(non-modal dialogs)
 * HTML Popover API 需要Chrome 114+, Safari 17+, Safari on iOS 18.3+支持, 局限性: 无箭头.
 * HTML 元素的`popover`特性支持"auto"和"manual": 
 * - auto: 可点击外部自动关闭"light dismiss"(轻型消除) 或按"ESC"键关闭. 一次只能显示一个独立的popover
 * - manual: 只能通过JS(hidePopover()或togglePopover()) 或command为"hide-popover"/"toggle-popover"的button关闭. 同时可以显示多个独立popover
 * 
 * 显示Popover的方式:
 * - JS方式: popoverEl.showPopover()或popoverEl.togglePopover()
 * - command为"show-popover"/"toggle-popover"的button <button commandfor="popover_id" command="show-popover">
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
  initShow?: boolean;
  children: [React.JSX.Element, React.JSX.Element];
}

/**
 * 基于HTML Popover API实现的弹出框  
 * 该组件的局限性:
 * 1. 想要自动定位到锚点
 *    - 要么只使用指定了`popoverTarget`特性的button, 灵活性不高, 比如应用到tooltip
 *    - 要么使用CSS的`position-*`, 需要较新的浏览器版本
 * 2. 无法应用自适应位置的箭头
 */
export function NativePopover(props: NativePopoverProps) {
  const { initShow = false, children } = props;

  const popoverId = useId();
  const anchorName = `--${useId()}`;

  return (
    <NativePopoverContext value={{ popoverId, anchorName, initShow }}>
      {children}
    </NativePopoverContext>
  );
}

NativePopover.AnchorButton = AnchorButton;
NativePopover.Dropdown = Dropdown;
