import { useRef, useState } from "react";
import { useUncontrolled } from "@rtdui/hooks";
import type { InputBaseOwnProps } from "../InputBase";
import { ChipsInput } from "../ChipsInput";
import { Popover, type PopoverHandle } from "../Popover";
import type { ListData, ListItem } from "../Popover/NavigableList/types";

export interface TagsInputProps
  extends
    InputBaseOwnProps,
    Omit<
      React.ComponentProps<"input">,
      "size" | "color" | "value" | "defaultValue" | "onChange"
    > {
  /** Data displayed in the dropdown */
  data?: ListData;

  /** Controlled component value */
  value?: string[];

  /** Default value for uncontrolled component */
  defaultValue?: string[];

  /** Called whe value changes */
  onChange?: (value: string[]) => void;

  /** Called when tag is removed */
  onRemove?: (value: string) => void;

  /** Called whe the clear button is clicked */
  onClear?: () => void;

  /** Default search value */
  defaultSearchValue?: string;

  /** Called when search changes */
  onSearchChange?: (value: string) => void;

  /** Maximum number of tags
   * @default Infinity
   */
  maxTags?: number;

  /** Determines whether duplicate tags are allowed
   * @default false
   */
  allowDuplicates?: boolean;

  /** Called when user tries to submit a duplicated tag */
  onDuplicate?: (value: string) => void;

  /** Characters that should trigger tags split
   * @default[',']
   */
  splitChars?: string[];

  /** Determines whether the clear button should be displayed in the right section when the component has value
   * @default false
   */
  clearable?: boolean;
}

export function TagsInput(props: TagsInputProps) {
  const {
    ref,
    className,
    style,
    size,
    value,
    defaultValue,
    onChange,
    onKeyDown,
    maxTags = Number.POSITIVE_INFINITY,
    allowDuplicates = false,
    onDuplicate,
    variant,
    data,
    defaultSearchValue,
    onSearchChange,
    readOnly,
    disabled,
    splitChars = [","],
    onFocus,
    onBlur,
    onPaste,
    leftSection,
    rightSection,
    inputContainer,
    inputWrapperOrder,
    withAsterisk,
    required,
    labelProps,
    descriptionProps,
    errorProps,
    description,
    label,
    error,
    form,
    autoComplete,
    type,
    clearable,
    onRemove,
    onClear,
    placeholder,
    ...others
  } = props;

  const [opened, setOpened] = useState(false);

  const [_value, setValue] = useUncontrolled({
    value,
    defaultValue,
    finalValue: [],
    onChange,
  });
  const [inputValue, setInputValue] = useState("");

  const popoverRef = useRef<PopoverHandle>(null);

  const handleInputChange = (val: string) => {
    setInputValue(val);
    if (val) {
      setOpened(true);
      // 输入值作为搜索值
      popoverRef.current!.setSearchValue(val);
      popoverRef.current!.setActiveIndex(0);
    } else {
      setOpened(false);
    }
  };

  // 重复项的处理
  const handleDuplicate = (val: string) => {
    setDuplicatedPrompt("The value duplicated");
    setTimeout(() => setDuplicatedPrompt(placeholder), 1000);
    onDuplicate?.(val);
  };

  const [duplicatedPrompt, setDuplicatedPrompt] = useState(placeholder);

  const handleSelectChange = (items: ListItem[]) => {
    const val = items[0].label;
    // 用户选择了重复项时
    if (!allowDuplicates && _value.includes(val)) {
      handleDuplicate(val);
      return;
    }
    setValue([..._value, val]);
    setOpened(false);
    setInputValue("");
  };

  // 如果匹配列表项则则以活动项的值作为分片内容
  // 否则, 以输入的内容作为分片内容
  const getValueOnEnter = (val: string) => {
    const activeIndex = popoverRef.current!.getActiveIndex();
    if (
      activeIndex !== null &&
      popoverRef.current!.getFilteredFlatData().length > 0
    ) {
      return popoverRef.current!.getFilteredFlatData()[activeIndex].label;
    } else {
      return val;
    }
  };

  return (
    <Popover
      ref={popoverRef}
      role="combobox"
      data={data}
      opened={opened}
      onChange={setOpened}
      disabled={disabled || readOnly}
      onSelectChange={handleSelectChange}
      toggleByTarget={false}
      withCheckIcon={false}
    >
      <Popover.Target>
        {(ref, events) => (
          <ChipsInput
            {...others}
            value={_value}
            onChange={setValue}
            inputValue={inputValue}
            onInputChange={handleInputChange}
            inputFieldRef={ref}
            inputFieldProps={events}
            maxTags={maxTags}
            disabled={disabled}
            readOnly={readOnly}
            clearable={clearable}
            placeholder={duplicatedPrompt}
            onDuplicate={handleDuplicate}
            getValueOnEnter={getValueOnEnter}
          />
        )}
      </Popover.Target>
      <Popover.Dropdown>
        <Popover.NavigableList />
      </Popover.Dropdown>
    </Popover>
  );
}
