import clsx from "clsx";
import { IconX, type IconProps } from "@tabler/icons-react";
import type { ThemeBaseSize } from "../theme.types";

export interface CloseButtonProps extends React.ComponentProps<"button"> {
  /**
   * @default "sm"
   */
  size?: ThemeBaseSize;
  /**
   * @default{size:"sm"}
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
    size = "sm",
    iconProps = { size: props.size },
    shape = "circle",
    className,
    style,
    ...others
  } = props;
  const getIconSize = (size?: string | number) => {
    switch (size) {
      case "xs":
        return 16;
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
      type="button"
      {...others}
      className={clsx(
        "close-btn",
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
