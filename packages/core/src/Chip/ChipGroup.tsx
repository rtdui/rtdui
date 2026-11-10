import clsx from "clsx";
import { ChipGroupContext } from "./context";
import type { ThemeBaseSize, ThemeSemanticColor } from "../theme.types";
import { useChipsInputContext } from "../ChipsInput/context";

export interface ChipGroupProps extends React.ComponentProps<"div"> {
  /** Controls spacing between pills, by default controlled by `size` */
  gap?: ThemeBaseSize | number;
  /** Controls size of the child `Pill` components and gap between them, `'sm'` by default */
  color?: ThemeSemanticColor;
  /** Controls size of the child `Pill` components and gap between them, `'sm'` by default */
  size?: ThemeBaseSize;
  /** Determines whether child `Pill` components should be disabled */
  disabled?: boolean;
  readOnly?: boolean;
}

export function ChipGroup(props: ChipGroupProps) {
  const { ref, className, style, size, color, disabled, readOnly, ...others } =
    props;
  // 如果在ChipsInput内则以ChipsInput的上下文中的值作为该组件上下文的初始值
  const chipsInputCtx = useChipsInputContext();
  const _size = chipsInputCtx?.size ?? size;
  const _color = chipsInputCtx?.color ?? color;
  const _disabled = chipsInputCtx?.disabled ?? disabled;
  const _readOnly = chipsInputCtx?.readOnly ?? readOnly;

  return (
    <ChipGroupContext
      value={{
        size: _size,
        color: _color,
        disabled: _disabled,
        readOnly: _readOnly,
      }}
    >
      <div
        ref={ref}
        className={clsx(
          "chip-group",
          "flex-1 self-stretch flex flex-wrap items-center gap-1",
          className,
        )}
        {...others}
      />
    </ChipGroupContext>
  );
}
