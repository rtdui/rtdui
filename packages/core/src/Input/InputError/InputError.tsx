import clsx from "clsx";
import { useInputWrapperContext } from "../context";
import type { ThemeFontSize } from "../../theme.types";
import { getFontSize, reduceSize } from "../../utils/getThemeSize";

export interface InputErrorProps extends React.ComponentProps<"p"> {
  /** Controls error `font-size`
   * @default "xs"
   */
  size?: ThemeFontSize;
}

export function InputError(props: InputErrorProps) {
  const { ref, className, style, size = "sm", ...others } = props;
  return (
    <p
      ref={ref}
      className={clsx(
        "field-error",
        "text-(length:--field-error-size)",
        "text-error",
        className,
      )}
      style={
        {
          ...style,
          "--field-error-size": getFontSize(reduceSize(size)),
        } as any
      }
      {...others}
    />
  );
}
