import { createOptionalContext } from "../utils";
import { type ChipGroupContextValue } from "../Chip/context";

export interface ChipsInputContextValue extends ChipGroupContextValue {
  fieldRef: React.Ref<HTMLInputElement>;
  hasError?: boolean;
}

export const [ChipsInputContext, useChipsInputContext] =
  createOptionalContext<ChipsInputContextValue>();
