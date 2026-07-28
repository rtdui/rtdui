import clsx from "clsx";
import type { ButtonProps } from "../Button/Button";

// biome-ignore format: 不换行更可读
export interface ButtonCheckboxProps
  extends
    Omit<React.ComponentProps<"input">, "color" | "onChange" | "size">,
    Pick<
      ButtonProps,
      | "color"
      | "size"
      | "shape"
      | "ghost"
      | "wide"
      | "glass"
      | "fullWidth"
      | "outline"
      | "dash"
      | "soft"
    > {
  label?: string;
  onChange?: (checked: boolean) => void;
}

/** ref属性会转发至内部的input元素 */
export function ButtonCheckbox(props: ButtonCheckboxProps) {
  const {
    ref,
    label,
    color,
    size,
    shape,
    ghost,
    wide,
    glass,
    fullWidth,
    outline,
    dash,
    soft,
    disabled,
    className,
    children,
    onChange,
    ...other
  } = props;

  const handleCheckedChange = (ev: React.ChangeEvent<HTMLInputElement>) => {
    onChange?.(ev.target.checked);
  };

  return (
    <input
      ref={ref}
      type="checkbox"
      aria-label={label}
      className={clsx(
        "btn",
        {
          "btn-primary": color === "primary",
          "btn-secondary": color === "secondary",
          "btn-accent": color === "accent",
          "btn-info": color === "info",
          "btn-success": color === "success",
          "btn-warning": color === "warning",
          "btn-error": color === "error",
          "btn-neutral": color === "neutral",

          "btn-xs": size === "xs",
          "btn-sm": size === "sm",
          "btn-md": size === "md",
          "btn-lg": size === "lg",
          "btn-xl": size === "xl",

          /****** Modifiers ******/
          "btn-square": shape === "square",
          "btn-circle": shape === "circle",
          "btn-wide": wide,
          "btn-block": fullWidth,

          /****** Styles ******/
          "btn-outline": outline,
          "btn-dash": dash,
          "btn-soft": soft,
          "btn-ghost": ghost,

          /****** Behaviors ******/
          "btn-disabled": disabled,

          /****** Miscs ******/
          glass: glass,
        },
        className,
      )}
      disabled={disabled}
      onChange={handleCheckedChange}
    />
  );
}
