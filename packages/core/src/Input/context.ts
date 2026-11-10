import { createOptionalContext } from "../utils";

interface InputWrapperContextValue {
  describedBy: string | undefined;
  inputId: string | undefined;
  labelId: string | undefined;
}

export const [InputWrapperContext, useInputWrapperContext] =
  createOptionalContext<InputWrapperContextValue>({
    describedBy: undefined,
    inputId: undefined,
    labelId: undefined,
  });
