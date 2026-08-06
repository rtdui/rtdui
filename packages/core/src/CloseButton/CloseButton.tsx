import clsx from "clsx";
import { IconX, type IconProps } from "@tabler/icons-react";
import type { ThemeSize } from "../theme.types";

export interface CloseButtonProps extends React.ComponentProps<"button"> {
  /**
   * @default "xs"
   */
  size?: ThemeSize;
  /**
   * Icon props
   */
  iconProps?: IconProps;
  /**
   * @default "circle"
   */
  shape?: "square" | "circle";
}

export function CloseButton(props: CloseButtonProps) {
  const {
    ref,
    type = "button",
    size = "xs",
    iconProps,
    shape = "circle",
    className,
    style,
    ...other
  } = props;
  const getIconSize = (size?: ThemeSize) => {
    switch (size) {
      case "xs":
        return 18;
      case "sm":
        return 20;
      case "md":
        return 24;
      case "lg":
        return 30;
      case "xl":
        return 34;
      default:
        return size ?? 24;
    }
  };
  return (
    <button
      ref={ref}
      type={type}
      {...other}
      className={clsx(
        "btn btn-ghost",
        {
          "btn-xs": size === "xs",
          "btn-sm": size === "sm",
          "btn-md": size === "md",
          "btn-lg": size === "lg",
          "btn-xl": size === "xl",
          "btn-square": shape === "square",
          "btn-circle": shape === "circle",
        },
        className,
      )}
    >
      <IconX size={getIconSize(size)} {...iconProps} />
    </button>
  );
}
