import clsx from "clsx";
import type { ThemeSize } from "../theme.types";

export interface CloseButtonProps extends React.ComponentProps<"button"> {
  /**
   * @default "xs"
   */
  size?: ThemeSize;
  /**
   * @default "circle"
   */
  shape?: "square" | "circle";
}

export function CloseButton(props: CloseButtonProps) {
  const {
    ref,
    type = "button",
    size = "sm",
    shape = "circle",
    className,
    style,
    ...other
  } = props;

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
      <span
        className={clsx({
          "text-xs": size === "xs",
          "text-sm": size === "sm",
          "text-base": size === "md",
          "text-xl": size === "lg",
          "text-2xl": size === "xl",
        })}
      >
        ✕
      </span>
    </button>
  );
}
