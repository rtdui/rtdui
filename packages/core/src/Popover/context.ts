import { type FloatingPortalProps } from "@floating-ui/react";
import { type ThemeColor } from "../theme.types";
import { createSafeContext } from "../utils";
import { usePopover } from "./use-popover";

type PopoverContextValue = ReturnType<typeof usePopover> & {
  getDropdownId: () => string;
  getTargetId: () => string;

  dropdownBgColor?: ThemeColor;
  withinPortal?: boolean;
  portalProps?: Omit<FloatingPortalProps, "children">;
  trapFocus?: boolean;
  keepMounted?: boolean;
};

export const [PopoverContextProvider, usePopoverContext] =
  createSafeContext<PopoverContextValue>(
    "Popover context was not found in the tree",
  );
