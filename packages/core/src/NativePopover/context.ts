import { createSafeContext } from "../utils";

interface NativePopoverContextValue {
  popoverId?: string;
  popoverRef?: React.RefObject<HTMLElement | null>;
  anchorName: string;
  initShow?: boolean;
  /** HTML `popover` attribute value
   * @default "auto"
   */
  popover?: "auto" | "manual" | "hint";
}

export const [NativePopoverContext, useNativePopoverContext] =
  createSafeContext<NativePopoverContextValue>(
    "Popover context was not found in the tree",
  );
