import clsx from "clsx";
import { mergeRefs } from "@rtdui/hooks";
import { usePopoverContext } from "./context";
import { getColor, getContrastColor } from "../utils";
import {
  FloatingArrow,
  FloatingFocusManager,
  FloatingPortal,
  type FloatingPortalProps,
} from "@floating-ui/react";

export interface DropdownProps extends React.ComponentProps<"div"> {}

export function Dropdown(props: DropdownProps) {
  const { ref, className, style, children, ...other } = props;

  const ctx = usePopoverContext();
  const { context: floatingContext } = ctx;

  if (ctx.disabled) {
    return null;
  }

  return (
    (ctx.isMounted || ctx.keepMounted) && (
      <OptionalFloatingPortal
        {...ctx.portalProps}
        withinPortal={ctx.withinPortal}
      >
        <FloatingFocusManager
          context={floatingContext}
          // disabled={!ctx.opened}
          disabled
          modal={ctx.trapFocus}
          initialFocus={ctx.role === "combobox" ? -1 : undefined}
          visuallyHiddenDismiss={ctx.role === "combobox" ? true : undefined}
          restoreFocus={ctx.role === "combobox"}
        >
          <div
            {...other}
            ref={mergeRefs(ctx.refs.setFloating, ref)}
            style={{
              ...style,
              ...ctx.transitionStyles,
              ...ctx.floatingStyles,
              backgroundColor: ctx.dropdownBgColor
                ? getColor(ctx.dropdownBgColor)
                : undefined,
              color: ctx.dropdownBgColor
                ? getContrastColor(ctx.dropdownBgColor)
                : undefined,
            }}
            // 不能在floating元素上设置overflow, 否则会因CSS定位的滚动容器的原因导致箭头显示有问题
            className={clsx(
              "bg-base-100 rounded-sm text-nowrap shadow-lg focus:outline-0 focus-visible:outline-0",
              className,
            )}
            {...ctx.getFloatingProps()}
          >
            {children}
            {ctx.withArrow && (
              <FloatingArrow
                ref={ctx.arrowRef}
                context={floatingContext}
                width={10}
                height={5}
                tipRadius={1}
                style={{
                  fill: ctx.dropdownBgColor
                    ? getColor(ctx.dropdownBgColor)
                    : undefined,
                  stroke: ctx.dropdownBgColor
                    ? getColor(ctx.dropdownBgColor)
                    : undefined,
                }}
              />
            )}
          </div>
        </FloatingFocusManager>
      </OptionalFloatingPortal>
    )
  );
}

interface OptionalPortalProps extends FloatingPortalProps {
  /** Determines whether children should be rendered inside `<Portal />`
   * @default true
   */
  withinPortal?: boolean;
}

/** 根据withinPortal属性决定是否作为portal渲染 */
function OptionalFloatingPortal(props: OptionalPortalProps) {
  const { withinPortal = true, children, ...others } = props;
  if (withinPortal) {
    return <FloatingPortal {...others}>{children}</FloatingPortal>;
  }

  return <>{children}</>;
}
