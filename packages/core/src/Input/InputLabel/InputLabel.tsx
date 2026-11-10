import clsx from "clsx";
import { IconHelp } from "@tabler/icons-react";
import { useInputWrapperContext } from "../context";
import type { ThemeBaseSize } from "../../theme.types";
import { getFontSize, getIconSize } from "../../utils/getThemeSize";
import { Tooltip } from "../../Tooltip";

export interface InputLabelProps extends React.ComponentProps<"label"> {
  /** Determines whether the required asterisk should be displayed  */
  required?: boolean;

  /** Controls label `font-size`, `'sm'` by default */
  size?: ThemeBaseSize;

  /** Root element of the label
   * @default "label"
   */
  labelElement?: "label" | "div";

  /** The tooltip icon side to the label */
  helper?: string;
}

export function InputLabel(props: InputLabelProps) {
  const {
    ref,
    className,
    style,
    size = "sm",
    required,
    htmlFor,
    helper,
    labelElement = "label",
    children,
    ...others
  } = props;

  const ctx = useInputWrapperContext();

  const LabelElement = labelElement as "label";

  return (
    <LabelElement
      ref={ref as any}
      className={clsx(
        "label gap-0.5",
        "ps-px",
        "text-base-content/60 text-(length:--field-label-size)",
        className,
      )}
      style={
        {
          ...style,
          "--field-label-size": getFontSize(size),
        } as any
      }
      htmlFor={labelElement === "label" ? htmlFor : undefined}
      data-required={required}
      {...others}
    >
      {children}
      {required && <span className="text-red-500">*</span>}
      {helper && (
        <Tooltip tip={helper}>
          <IconHelp
            className="flex-none stroke-base-content/40"
            stroke={1.5}
            size={getIconSize(size, 16)}
          />
        </Tooltip>
      )}
    </LabelElement>
  );
}
