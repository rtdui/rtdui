import { createOptionalContext } from "../utils";
import type { ThemeBaseSize, ThemeSemanticColor } from "../theme.types";

export interface ChipGroupContextValue {
  size?: ThemeBaseSize;
  color?: ThemeSemanticColor;
  disabled?: boolean;
  readOnly?: boolean;
}

export const [ChipGroupContext, useChipGroupContext] =
  createOptionalContext<ChipGroupContextValue>();
