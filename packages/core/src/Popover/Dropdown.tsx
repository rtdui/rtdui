import clsx from "clsx";
import { mergeRefs, useMergedRef } from "@rtdui/hooks";
import { Transition } from "../Transition";
import { usePopoverContext } from "./context";
import { getColor, getContrastColor } from "../utils";
import {
  FloatingArrow,
  FloatingFocusManager,
  FloatingPortal,
  FloatingPortalProps,
} from "@floating-ui/react";

export interface DropdownProps extends React.ComponentProps<"div"> {}

export function Dropdown(props: DropdownProps) {
  const { ref, className, style, children, ...other } = props;

  const ctx = usePopoverContext();
  const { context: floatingContext } = ctx;

  const ariaProps = ctx.withAria
    ? {
        "aria-labelledby": ctx.getTargetId(),
        role: "dialog",
        id: ctx.getDropdownId(),
      }
    : {};

  const mergedRef = useMergedRef(ref, ctx.refs.setFloating);

  if (ctx.dropdownDisabled) {
    return null;
  }

  return (
    (ctx.opened || ctx.keepMounted) && (
      <OptionalFloatingPortal
        {...ctx.portalProps}
        withinPortal={ctx.withinPortal}
      >
        <Transition
          in={ctx.opened}
          appear={ctx.opened}
          {...ctx.transitionProps}
          transition={ctx.transitionProps?.transition || "fade"}
          duration={ctx.transitionProps?.duration ?? 150}
          unmountOnExit={!ctx.keepMounted}
        >
          {(transitionRef, transitionStyles) => (
            <FloatingFocusManager
              disabled={!ctx.trapFocus}
              context={floatingContext}
              modal={ctx.trapFocus}
              returnFocus={ctx.returnFocus}
            >
              <div
                {...ariaProps}
                {...other}
                ref={mergeRefs(transitionRef, mergedRef)}
                {...ctx.getFloatingProps()}
                className={clsx(
                  "rounded-box shadow focus-visible:outline-none",
                  className,
                )}
                style={
                  {
                    ...style,
                    ...transitionStyles,
                    ...ctx.floatingStyles,
                    backgroundColor: ctx.dropdownBgColor
                      ? getColor(ctx.dropdownBgColor)
                      : undefined,
                    color: ctx.dropdownBgColor
                      ? getContrastColor(ctx.dropdownBgColor)
                      : undefined,
                  } as any
                }
              >
                {children}
                {ctx.withArrow && (
                  <FloatingArrow
                    ref={ctx.arrowRef}
                    context={floatingContext}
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
          )}
        </Transition>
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
