import { useId } from "@rtdui/hooks";
import { PopoverContextProvider } from "./context";
import { Dropdown } from "./Dropdown";
import { Target } from "./Target";
import { usePopover, type UsePopoverOptions } from "./use-popover";
import { type ThemeColor } from "../theme.types";
import { type TransitionProps } from "../Transition";
import { FloatingPortalProps } from "@floating-ui/react";

export interface PopoverProps extends UsePopoverOptions {
  /** id base to create accessibility connections */
  id?: string;
  /** `Popover.Target` and `Popover.Dropdown` components */
  children?: React.ReactNode;

  // use to context
  /**
   * Determines whether dropdown and target elements should have accessible roles
   * @default true
   */
  withAria?: boolean;
  /**
   * dropdown disable open
   * @default false
   */
  dropdownDisabled?: boolean;
  /**
   * background color of dropdown and arrow, default 'bg-base-100'
   * @default "base1"
   */
  dropdownBgColor?: ThemeColor;
  /** dropdown transition */
  transitionProps?: Omit<TransitionProps, "children">;
  /**
   * dropdown within portal
   * @default true
   */
  withinPortal?: boolean;
  /** dropdown portal props while within portal */
  portalProps?: Omit<FloatingPortalProps, "children">;
  /**
   * dropdown trap focus (modal focus)
   * @default false
   */
  trapFocus?: boolean;
  /**
   * dropdown return focus to trigger when closed
   * @default false
   */
  returnFocus?: boolean;
  /**
   * dropdown keep mounted
   * @default false
   */
  keepMounted?: boolean;
}

export function Popover(props: PopoverProps) {
  const {
    id,
    children,

    withAria = true,
    dropdownDisabled = false,
    dropdownBgColor = "base1",
    transitionProps = { transition: "fade", duration: 150 },
    withinPortal = true,
    portalProps,
    trapFocus = false,
    returnFocus = false,
    keepMounted = false,

    opened,
    defaultOpened,
    onChange,
    onOpen,
    onClose,
    withArrow = false,
    closeByOutside = true,
    closeByEsc = true,
    toggleByTarget = true,
    openByHover = false,
    openByFocus = false,

    placement,
    strategy,
  } = props;

  const _id = useId(id);
  const popover = usePopover({
    opened,
    defaultOpened,
    onChange,
    onOpen,
    onClose,
    withArrow,
    closeByOutside,
    closeByEsc,
    toggleByTarget,
    openByHover,
    openByFocus,

    placement,
    strategy,
  });

  return (
    <PopoverContextProvider
      value={{
        getTargetId: () => `${_id}-target`,
        getDropdownId: () => `${_id}-dropdown`,
        withAria,
        dropdownDisabled,
        dropdownBgColor,
        transitionProps,
        withinPortal,
        portalProps,
        trapFocus,
        returnFocus,
        keepMounted,
        ...popover,
      }}
    >
      {children}
    </PopoverContextProvider>
  );
}

Popover.Target = Target;
/** @deprecated use `Popover.Target` instand */
Popover.Trigger = Target;
Popover.Dropdown = Dropdown;
