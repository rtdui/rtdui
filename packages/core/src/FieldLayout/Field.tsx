import clsx from "clsx";
import { type CSSProperties } from "react";
import { useFieldLayoutContext } from "./context";
import { Grid } from "../Grid";

export interface FieldProps extends React.ComponentProps<"div"> {
  spanFull?: boolean;
}
export function Field(props: FieldProps) {
  const { spanFull, style, className, ...other } = props;

  const ctx = useFieldLayoutContext();

  return (
    <Grid.Col
      span={{ base: 12, "3xl": spanFull ? 12 : 6, "5xl": spanFull ? 12 : 4 }}
      className={clsx(
        {
          "grid grid-cols-[var(--label-width)_1fr] items-center gap-x-1":
            ctx.mode === "horizontal",
        },
        className,
      )}
      style={
        {
          ...style,
          "--label-width": `${ctx.labelWidth}px`,
        } as CSSProperties
      }
      {...other}
    />
  );
}
