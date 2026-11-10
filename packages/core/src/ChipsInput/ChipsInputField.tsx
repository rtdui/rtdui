import clsx from "clsx";
import { useMergedRef } from "@rtdui/hooks";
import { useChipsInputContext } from "./context";

export interface ChipsInputFieldProps extends Omit<
  React.ComponentProps<"input">,
  "type"
> {
  /** Controls input styles when focused. If `auto` the input is hidden when not focused. If `visible` the input will always remain visible
   * @default "visible"
   */
  type?: "auto" | "visible" | "hidden";

  /** If set, cursor is changed to pointer */
  pointer?: boolean;
}

export function ChipsInputField(props: ChipsInputFieldProps) {
  const {
    ref,
    className,
    type = "visible",
    disabled,
    pointer,
    ...others
  } = props;
  const ctx = useChipsInputContext();

  const _disabled = disabled || ctx?.disabled;

  return (
    <input
      ref={useMergedRef(ref, ctx?.fieldRef)}
      type="text"
      disabled={_disabled}
      {...others}
      className={clsx("chip-input-field", "flex-1 w-auto h-auto", className)}
      aria-invalid={ctx?.hasError}
      onMouseDown={(event) => !pointer && event.stopPropagation()}
    />
  );
}
