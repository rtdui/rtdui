import clsx from "clsx";
import type { ThemeBaseSize } from "../theme.types";
import { useUncontrolled } from "@rtdui/hooks";

export interface FilterItem {
  value: string;
  label: string;
}

interface BaseProps extends Omit<
  React.ComponentProps<"fieldset">,
  "value" | "defaultValue" | "onChange"
> {
  name: string;
  data: (string | FilterItem)[];
  size?: ThemeBaseSize;
  /**
   * ghost style button
   * @default false
   */
  ghost?: boolean;

  // multiple?: boolean;
  // value?: string | string[];
  // defaultValue?: string | string[];
  // onChange?: (val: string | string[]) => void;
}
interface NonMultipleProps {
  multiple?: false;
  value?: string;
  defaultValue?: string;
  onChange?: (val: string) => void;
}
interface MultipleProps {
  multiple: true;
  value?: string[];
  defaultValue?: string[];
  onChange?: (val: string[]) => void;
}
export type FilterProps = BaseProps & (NonMultipleProps | MultipleProps);

/** 功能类似于Radio组的过滤器组件,支持单选或多选 */
export function Filter(props: FilterProps) {
  const {
    name,
    data = [],
    size = "sm",
    ghost,
    multiple = false,
    className,
    value,
    defaultValue,
    onChange,
    ...other
  } = props;

  const _data = data.map((d) =>
    typeof d === "string" ? { label: d, value: d } : d,
  );

  const [_value, setValue] = useUncontrolled({
    value,
    defaultValue,
    finalValue: multiple ? [] : "",
    onChange: onChange as any,
  });

  const handeRadioChange = (ev: React.ChangeEvent<HTMLInputElement>) => {
    setValue(
      multiple
        ? toggleArrayItem(_value as string[], ev.target.value)
        : ev.target.value,
    );
  };

  const handeResetClick = () => {
    setValue(multiple ? [] : "");
  };

  return (
    <fieldset className={clsx("filter", className)} {...other}>
      <input
        className={clsx("btn", "filter-reset", {
          "btn-xs": size === "xs",
          "btn-sm": size === "sm",
          "btn-md": size === "md",
          "btn-lg": size === "lg",
          "btn-xl": size === "xl",
          "btn-ghost": ghost,
        })}
        type="radio"
        aria-label="x"
        // 使用onClick事件是为了避免设置name从而防止该input和表单一起提交到服务器
        onClick={handeResetClick}
      />
      {_data.map((d) => (
        <input
          key={d.value}
          className={clsx("btn", {
            "btn-xs": size === "xs",
            "btn-sm": size === "sm",
            "btn-md": size === "md",
            "btn-lg": size === "lg",
            "btn-xl": size === "xl",
            "btn-ghost": ghost,
          })}
          type={multiple ? "checkbox" : "radio"}
          // type="radio"
          name={name}
          aria-label={d.label}
          value={d.value}
          checked={
            multiple
              ? (_value as string[]).includes(d.value)
              : _value === d.value
          }
          onChange={handeRadioChange}
        />
      ))}
    </fieldset>
  );
}

function toggleArrayItem(arr: string[], val: string): string[] {
  return arr.includes(val) ? arr.filter((item) => item !== val) : [...arr, val];
}
