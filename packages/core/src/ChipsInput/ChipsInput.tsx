import { useRef } from "react";
import clsx from "clsx";
import { ChipsInputContext } from "./context";
import { ChipsInputField, type ChipsInputFieldProps } from "./ChipsInputField";
import { InputBase, type InputBaseOwnProps } from "../InputBase";
import { Chip } from "../Chip/Chip";
import { useMergedRef, useUncontrolled } from "@rtdui/hooks";
import { CloseButton } from "../CloseButton";
import { Input } from "../Input";

export interface ChipsInputProps
  extends
    InputBaseOwnProps,
    Omit<
      React.ComponentProps<"input">,
      "color" | "size" | "value" | "defaultValue" | "onChange"
    > {
  inputFieldRef?: React.Ref<HTMLInputElement>;
  inputFieldProps?: ChipsInputFieldProps;
  value?: string[];
  defaultValue?: string[];
  onChange?: (val: string[]) => void;
  inputValue?: string;
  defaultInputValue?: string;
  onInputChange?: (val: string) => void;
  /** Determines whether the clear button should be displayed in the right section when the component has value
   * @default false
   */
  clearable?: boolean;
  /** Characters that should trigger tags split
   * @default[',']
   */
  splitChars?: string[];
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
  /** Called when tag is removed */
  onRemove?: (value: string) => void;
  /** Determines whether allow user input
   * @default false
   */
  allowInput?: boolean;
  /**
   * 当按下Enter键时执行回调确定什么内容作为分片内容  
   * 在TagsInput中尤其有用
   * @default `(input)=>input`
   */
  getValueOnEnter?: (input: string) => string;
}

export function ChipsInput(props: ChipsInputProps) {
  const {
    ref,
    inputFieldRef,
    inputFieldProps,

    clearable,
    rightSection,
    splitChars = [","],
    value,
    defaultValue,
    onChange,
    inputValue,
    defaultInputValue,
    onInputChange,

    getValueOnEnter = (input) => input,

    allowInput = true,
    maxTags = Number.POSITIVE_INFINITY,
    allowDuplicates = false,
    onDuplicate,
    onRemove,
    onPaste,
    children,
    placeholder,
    size = "sm",
    name,
    disabled,
    readOnly,
    error,
    variant,
    ...others
  } = props;

  // 排除掉Space键和Enter键，它们有特殊处理
  let _splitChars = splitChars.filter(
    (d) => d.toLowerCase() !== "enter" || d.toLowerCase() !== "space",
  );
  if (_splitChars.length === 0) {
    _splitChars = [","];
  }

  const fieldRef = useRef<HTMLInputElement>(null);
  const mergedFieldRef = useMergedRef(fieldRef, inputFieldRef);

  const [_value, setValue, controlled] = useUncontrolled({
    value, // 逗号分隔的字符串
    defaultValue, // 逗号分隔的字符串
    finalValue: [],
    onChange,
  });

  const [_inputValue, setInputValue] = useUncontrolled({
    value: inputValue,
    defaultValue: defaultInputValue,
    finalValue: "",
    onChange: onInputChange,
  });

  const chips = _value.map((d, index) => (
    <Chip
      key={index}
      label={d.trim()}
      disabled={disabled}
      readOnly={readOnly}
      variant="ghost"
      onDelete={
        !readOnly
          ? () => {
              setValue(_value.filter((dd) => dd !== d));
              onRemove?.(d);
            }
          : undefined
      }
    />
  ));

  /** 处理splitChars键分片上屏 */
  const handleInputKeydown = (ev: React.KeyboardEvent<HTMLInputElement>) => {
    inputFieldProps?.onKeyDown?.(ev);
    let __inputValue = _inputValue.trim();
    const { length } = __inputValue;

    // 常常启用Enter键是为了移动端快速上屏,因为符号键在移动端通常在虚拟键盘的第二屏。
    if ((_splitChars.includes(ev.key) || ev.key === "Enter") && length > 0) {
      ev.preventDefault();
      ev.stopPropagation();
      // 决定实际的分片内容, 当在TagsInput内, 分片内容应该是搜索到的列表项的值
      if (ev.key === "Enter") {
        __inputValue = getValueOnEnter(__inputValue);
      }
      const isDuplicate = _value.some(
        (d) => d.toLowerCase() === __inputValue.toLowerCase(),
      );
      if (isDuplicate) {
        onDuplicate?.(__inputValue);
      }

      setValue(
        getSplittedTags({
          splitChars,
          allowDuplicates,
          maxTags,
          value: __inputValue,
          currentTags: _value,
        }),
      );
      setInputValue("");
    }

    if (
      ev.key === "Backspace" &&
      length === 0 &&
      _value.length > 0 &&
      !ev.nativeEvent.isComposing
    ) {
      onRemove?.(_value[_value.length - 1]);
      setValue(_value.slice(0, _value.length - 1));
    }
  };

  /** 对于粘贴的文本也进行`,`分片上屏 */
  const handlePaste = (event: React.ClipboardEvent<HTMLInputElement>) => {
    onPaste?.(event);
    event.preventDefault();

    if (event.clipboardData) {
      const pastedText = event.clipboardData.getData("text/plain");
      setValue(
        getSplittedTags({
          splitChars,
          allowDuplicates,
          maxTags,
          value: pastedText,
          currentTags: _value,
        }),
      );
      setInputValue("");
    }
  };

  const clearButton = clearable &&
    _value.length > 0 &&
    !disabled &&
    !readOnly && (
      <CloseButton
        size="sm"
        onClick={() => {
          setValue([]);
          setInputValue("");
        }}
      />
    );

  return (
    <ChipsInputContext
      value={{
        fieldRef: mergedFieldRef,
        size,
        disabled,
        readOnly,
        hasError: !!error,
      }}
    >
      <InputBase
        ref={ref}
        as="div"
        size={size}
        error={error}
        variant={variant}
        className={clsx("chips-input")}
        disabled={disabled}
        withAria={false}
        rightSection={rightSection || clearButton}
        {...others}
      >
        {placeholder && _value?.length === 0 && !allowInput && (
          <Input.Placeholder>{placeholder}</Input.Placeholder>
        )}
        <Chip.Group>
          {chips}
          {!disabled && !readOnly && allowInput && (
            <ChipsInputField
              ref={inputFieldRef}
              {...inputFieldProps}
              placeholder={placeholder}
              disabled={disabled}
              readOnly={readOnly}
              value={_inputValue}
              onChange={(ev) => setInputValue(ev.target.value)}
              onKeyDown={handleInputKeydown}
              onPaste={handlePaste}
            />
          )}
        </Chip.Group>
        {children ||
          (name && (
            <input
              type="hidden"
              name={name}
              value={Array.isArray(_value) ? _value.join(",") : _value || ""}
            />
          ))}
      </InputBase>
    </ChipsInputContext>
  );
}

ChipsInput.Field = ChipsInputField;

function splitTags(splitChars: string[] | undefined, value: string) {
  if (!splitChars) return [value];

  return value
    .split(new RegExp(`[${splitChars.join("")}]`))
    .map((tag) => tag.trim())
    .filter((tag) => tag !== "");
}

interface GetSplittedTagsInput {
  splitChars?: string[];
  allowDuplicates?: boolean;
  maxTags?: number;
  value: string;
  currentTags: string[];
}
function getSplittedTags({
  splitChars,
  allowDuplicates,
  maxTags,
  value,
  currentTags,
}: GetSplittedTagsInput) {
  const splitted = splitTags(splitChars, value);
  const merged = allowDuplicates
    ? [...currentTags, ...splitted]
    : [...new Set([...currentTags, ...splitted])];

  return maxTags ? merged.slice(0, maxTags) : merged;
}
