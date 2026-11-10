import clsx from "clsx";
import { NativeSelectOption } from "./NativeSelectOption";
import type { ThemeBaseSize, ThemeSemanticColor } from "../theme.types";
import type { ListData } from "../Popover/NavigableList/types";
import { parseListData } from "../Popover/NavigableList/utils";

export interface NativeSelectProps extends Omit<
  React.ComponentProps<"select">,
  "size"
> {
  size?: ThemeBaseSize;
  color?: ThemeSemanticColor;
  ghost?: boolean;
  data?: ListData;
  multipleMode?: "combobox" | "listbox";
}

export function NativeSelect(props: NativeSelectProps) {
  const {
    ref,
    multiple,
    multipleMode = "combobox",
    size,
    color,
    ghost,
    data,
    className,
    children,
    ...others
  } = props;

  const parsedData = parseListData(data);

  const options = parsedData.map((d, index) => (
    <NativeSelectOption key={index} item={d} />
  ));

  return (
    <select
      ref={ref}
      {...others}
      multiple={multiple}
      // 原生select元素multiple且size=1则会显示多选的下拉列表
      size={multiple && multipleMode === "combobox" ? 1 : undefined}
      className={clsx(
        "select",
        {
          "select-xs": size === "xs",
          "select-sm": size === "sm",
          "select-lg": size === "lg",
          "select-xl": size === "xl",

          "select-neutral": color === "neutral",
          "select-primary": color === "primary",
          "select-secondary": color === "secondary",
          "select-accent": color === "accent",
          "select-info": color === "info",
          "select-warning": color === "warning",
          "select-success": color === "success",
          "select-error": color === "error",

          "select-ghost": !!ghost,

          "pl-3 py-0 h-(--size) bg-none":
            multiple && multipleMode === "combobox",
        },
        className,
      )}
    >
      {children || options}
    </select>
  );
}
