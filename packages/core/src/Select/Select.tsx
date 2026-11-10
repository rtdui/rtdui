import { useDidUpdate, useUncontrolled } from "@rtdui/hooks";
import { InputBase } from "../InputBase";
import { Popover, type PopoverHandle } from "../Popover";
import { IconSelector } from "@tabler/icons-react";
import { getIconSize } from "../utils/getThemeSize";
import type { ListData, ListItem } from "../Popover/NavigableList/types";
import { useRef, useState } from "react";
import clsx from "clsx";
import { type TextInputProps } from "../TextInput";
import { ChipsInput } from "../ChipsInput";
import { Input } from "../Input";

export interface CommonProps extends Omit<
  TextInputProps,
  "value" | "defaultValue" | "onChange"
> {
  data: ListData;
  /**
   * Determines whether the clear button should be displayed in the right section when the component has value
   * @default false
   */
  clearable?: boolean;
  /** Called when the clear button is clicked */
  onClear?: () => void;
  /**
   * Determines whether the select should be searchable
   * @default false
   */
  searchable?: boolean;
  /** Message displayed when no option matched current search query, only applicable when `searchable` prop is set */
  nothingFoundMessage?: React.ReactNode;
  /**
   * Determines whether check icon should be displayed near the selected option label
   * @default true
   */
  withCheckIcon?: boolean;
  /**
   * Determines whether it should be possible to deselect value by clicking on the selected option
   * while `hidePickedOptions` is false
   * @default true
   */
  allowDeselect?: boolean;
  /**
   * Determines whether picked options should be removed from the options list while multiple  
   * always ignore while non multiple
   * @default false
   */
  hidePickedOptions?: boolean;
  /**
   * Maximum allow number of values  
   * always ignore while non multiple
   * @default Infinity
   */
  multipleLimit?: number;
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

export type SelectProps = CommonProps & (NonMultipleProps | MultipleProps);

export function Select(props: SelectProps) {
  const {
    data,
    clearable,
    onClear,
    searchable = false,
    allowDeselect = true,
    withCheckIcon = true,
    nothingFoundMessage,
    hidePickedOptions,
    multipleLimit,

    multiple = false,
    defaultValue,
    value,
    onChange,

    size = "sm",
    rightSection,
    rightSectionPointerEvents,

    onFocus,
    onBlur,
    onClick,
    readOnly, // 会禁用下拉
    disabled, // 会禁用下拉
    autoComplete,

    ...others
  } = props;

  const _clearable = clearable ?? (multiple ? true : undefined);

  const [_value, setValue] = useUncontrolled({
    value,
    defaultValue,
    finalValue: multiple ? [] : "",
    onChange: onChange as any,
  });
  const [opened, setOpened] = useState(false);

  useDidUpdate(() => {
    // 当动态切换multiple属性时重置_value状态, 防止它的旧值导致类型不匹配报错.
    popoverRef.current?.setSelectItems([]);
    if (multiple) setValue([]);
    else setValue("");
  }, [multiple]);

  const popoverRef = useRef<PopoverHandle>(null);

  // ChipsInput值改变时的处理
  const handleChipsChange = (vals: string[]) => {
    const newSelected = popoverRef.current
      ?.getParsedFlatData()
      // ChipsInput中使用的是label值
      .filter((d) => vals.includes(d.label));

    // `setSelectItems`方法会到handleSelectChange中
    // 因此不必在此处更新组件的值
    popoverRef.current?.setSelectItems(newSelected ?? []);
  };

  // 统一处理点,保证_value和selectedItems同步且一致。
  const handleSelectChange = (items: ListItem[]) => {
    if (multiple) {
      const newVal = items.map((d) => d.value!);
      setValue(newVal);
    } else {
      setValue(items[0]?.value ?? "");
      setOpened(false);
    }
  };

  const target = (ref: React.Ref<any>, events: Record<string, any>): any => {
    if (multiple) {
      if (!_value || !Array.isArray(_value)) {
        return;
      }
      const __value = _value as string[];
      const displayValue =
        popoverRef.current
          ?.getParsedFlatData()
          .filter((d) => __value.some((dd) => dd === d.value))
          .map((d) => d.label) ?? [];

      const hasClearBtn =
        _clearable && __value.length > 0 && !disabled && !readOnly;

      return (
        <ChipsInput
          ref={ref}
          {...others}
          {...events}
          allowInput={false}
          size={size}
          disabled={disabled}
          tabIndex={0}
          rightSection={
            rightSection ??
            (hasClearBtn ? (
              <Popover.ClearButton size="xs" className="text-black/60" />
            ) : (
              <IconSelector size={getIconSize(size)} className="opacity-35" />
            ))
          }
          rightSectionPointerEvents={
            hasClearBtn ? "auto" : rightSectionPointerEvents
          }
          pointer
          value={displayValue}
          onChange={(ev) => {
            // Chip的移除按钮点击后会执行到此
            handleChipsChange(ev);
            events.onChange?.(ev);
          }}
        >
          <input
            type="hidden"
            name={others.name}
            value={Array.isArray(_value) ? _value.join(",") : _value || ""}
          />
        </ChipsInput>
      );
    } else {
      if (_value && Array.isArray(_value)) {
        return;
      }
      const __value = _value as string;
      const displayValue = __value
        ? (popoverRef.current
            ?.getParsedFlatData()
            .find((d) => d.value === __value)?.label ?? "")
        : "";
      const hasClearBtn = _clearable && __value && !disabled && !readOnly;
      return (
        <InputBase
          as="div"
          ref={ref}
          {...others}
          {...events}
          tabIndex={!disabled ? 0 : undefined}
          size={size}
          rightSection={
            rightSection ??
            (hasClearBtn ? (
              <Popover.ClearButton size="xs" className="text-black/60" />
            ) : (
              <IconSelector size={getIconSize(size)} className="opacity-35" />
            ))
          }
          rightSectionPointerEvents={
            hasClearBtn ? "auto" : rightSectionPointerEvents
          }
          disabled={disabled}
        >
          {others.placeholder && !displayValue && (
            <Input.Placeholder>{others.placeholder}</Input.Placeholder>
          )}
          {displayValue}
          <input type="hidden" name={others.name} value={_value || ""} />
        </InputBase>
      );
    }
  };

  return (
    <>
      <Popover
        ref={popoverRef}
        role="combobox"
        data={data}
        opened={opened}
        onChange={setOpened}
        multiple={multiple}
        multipleLimit={multipleLimit}
        hidePickedOptions={hidePickedOptions}
        allowDeselect={allowDeselect}
        disabled={disabled || readOnly}
        onSelectChange={handleSelectChange}
        toggleByTarget={multiple ? false : true}
        withCheckIcon={withCheckIcon}
      >
        <Popover.Target>{target}</Popover.Target>
        <Popover.Dropdown>
          <Popover.NavigableList searchable={searchable} />
        </Popover.Dropdown>
      </Popover>
    </>
  );
}
