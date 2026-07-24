import clsx from "clsx";
import {
  Box,
  type BoxProps,
  type PolymorphicComponentProps,
} from "../Polymorphic";
import type { ThemeSemanticColor } from "../theme.types";

// Component-specific props should be specified separately
export type LinkOwnProps = {
  color?: ThemeSemanticColor;
  /**
   * Only shows underline on hover
   * @default false
   */
  hover?: boolean;
};

// Merge own props with others inherited from the underlying element type
export type LinkProps<E extends React.ElementType> = PolymorphicComponentProps<
  E,
  LinkOwnProps
>;

// An HTML tag or a different React component can be rendered by default
const defaultElement = "a";

/** 多态组件, ref会转发给实际的组件 */
export function Link<E extends React.ElementType = typeof defaultElement>(
  props: LinkProps<E>,
) {
  const {
    as = defaultElement,
    color,
    hover = false,
    className,
    ...other
  } = props;

  const boxProps = other as BoxProps<E>;

  return (
    <Box
      as={as}
      className={clsx(
        "link",
        {
          "link-primary": color === "primary",
          "link-secondary": color === "secondary",
          "link-accent": color === "accent",
          "link-info": color === "info",
          "link-success": color === "success",
          "link-warning": color === "warning",
          "link-error": color === "error",
          "link-neutral": color === "neutral",

          "link-hover": hover,
        },
        className,
      )}
      {...boxProps}
    />
  );
}
