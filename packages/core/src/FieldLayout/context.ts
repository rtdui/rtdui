import { createSafeContext } from "../utils";

type FieldLayoutContextValue = {
  labelWidth?: number;
  mode?: "horizontal" | "vertical";
};

export const [FieldLayoutContext, useFieldLayoutContext] =
  createSafeContext<FieldLayoutContextValue>(
    "FieldLayout context was not found in the tree",
  );
