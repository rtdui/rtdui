import clsx from "clsx";
import { type PolymorphicComponentProps } from "../Polymorphic";
import { getRadius } from "../utils";
import type { ThemeRadiusSize, ThemeSpacingSize } from "../theme.types";
import { getSpacingSize } from "../utils/getThemeSize";

// Component-specific props should be specified separately
export type PaperOwnProps = {
  elevation?: "xs" | "sm" | "md" | "lg" | "xl" | "2xl";
  radius?: ThemeRadiusSize;
  padding?: ThemeSpacingSize;
};

// Merge own props with others inherited from the underlying element type
export type PaperProps<E extends React.ElementType> = PolymorphicComponentProps<
  E,
  PaperOwnProps
>;

// An HTML tag or a different React component can be rendered by default
const defaultElement = "div";

/** 多态组件, ref会转发给实际的组件 */
export function Paper<E extends React.ElementType = typeof defaultElement>(
  props: PaperProps<E>,
) {
  const {
    as: Component = defaultElement,
    ref,
    color,
    size,
    elevation,
    radius = "md",
    padding = "md",
    className,
    style,
    children,
    ...other
  } = props;

  return (
    <Component
      ref={ref}
      className={clsx(
        "bg-base-100 rounded-(--paper-rounded) p-(--paper-spacing)",
        {
          "shadow-xs": elevation === "xs",
          shadow: elevation === "sm",
          "shadow-md": elevation === "md",
          "shadow-lg": elevation === "lg",
          "shadow-xl": elevation === "xl",
          "shadow-2xl": elevation === "2xl",
        },
        className,
      )}
      style={
        {
          ...style,
          "--paper-rounded": getRadius(radius),
          "--paper-spacing": getSpacingSize(padding),
        } as any
      }
      {...other}
    >
      {children}
    </Component>
  );
}
