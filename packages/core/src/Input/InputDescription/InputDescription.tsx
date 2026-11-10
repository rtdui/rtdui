import clsx from "clsx";
import { useInputWrapperContext } from "../context";
import type { ThemeFontSize } from "../../theme.types";
import { getFontSize, reduceSize } from "../../utils/getThemeSize";

export interface InputDescriptionProps extends React.ComponentProps<"p"> {
  /** Controls description `font-size`
   * @default "xs"
   */
  size?: ThemeFontSize;
}

export function InputDescription(props: InputDescriptionProps) {
  const { className, style, size = "xs", ...other } = props;

  return (
    <p
      className={clsx(
        "field-description",
        "text-base-content/50 text-(length:--field-description-size)",
        className,
      )}
      style={
        {
          ...style,
          "--field-description-size": getFontSize(reduceSize(size)),
        } as any
      }
      {...other}
    />
  );
}
