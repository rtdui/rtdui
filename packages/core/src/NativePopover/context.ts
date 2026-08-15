import { createSafeContext } from "../utils";

interface NativePopoverContextValue {
  popoverId?: string;
  anchorName: string;
  initShow?: boolean;
}

export const [NativePopoverContext, useNativePopoverContext] =
  createSafeContext<NativePopoverContextValue>(
    "Popover context was not found in the tree",
  );
