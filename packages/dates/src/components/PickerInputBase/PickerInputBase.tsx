import clsx from "clsx";
import {
  Input,
  Popover,
  type InputBaseOwnProps,
  type PopoverProps,
  type ThemeSize,
  useInputProps,
  CloseButton,
} from "@rtdui/core";
import { useMergedRef, type useDisclosure } from "@rtdui/hooks";
import type { DatePickerType } from "../../types";
import type { DateFormatter } from "../../utils";
import {
  HiddenDatesInput,
  type HiddenDatesInputValue,
} from "../HiddenDatesInput";

export interface DateInputSharedProps
  extends
    Omit<InputBaseOwnProps, "size">,
    Omit<
      React.ComponentProps<"button">,
      "color" | "defaultValue" | "value" | "onChange" | "type"
    > {
  /** Determines whether dropdown should be closed when date is selected, not applicable when type="multiple"
   * @default true
   */
  closeOnChange?: boolean;

  /** Type of dropdown, defaults to popover
   * @default "popover"
   * @todo modal
   */
  dropdownType?: "popover" | "modal";

  /** Props passed down to Popover component */
  popoverProps?: Partial<Omit<PopoverProps, "children">>;

  /** Props passed down to Modal component */
  // modalProps?: Partial<Omit<ModalProps, "children">>;

  /** Determines whether input value can be cleared, adds clear button to right section
   * @default false
   */
  clearable?: boolean;

  /** Props passed down to clear button */
  clearButtonProps?: React.ComponentProps<"button">;

  /** Determines whether the user can modify the value */
  readOnly?: boolean;

  /** Determines whether dates value should be sorted before onChange call, only applicable when type="multiple"
   * @default true
   */
  sortDates?: boolean;

  /** Separator between range value */
  labelSeparator?: string;

  /** Input placeholder */
  placeholder?: string;

  /** A function to format selected dates values into a string. By default, date is formatted based on the input type. */
  valueFormatter?: DateFormatter;
}

export interface PickerInputBaseProps extends DateInputSharedProps {
  children: React.ReactNode;
  formattedValue: string | null | undefined;
  dropdownHandlers: ReturnType<typeof useDisclosure>[1];
  dropdownOpened: boolean;
  onClear: () => void;
  shouldClear: boolean;
  value: HiddenDatesInputValue;
  type: DatePickerType;
  size?: ThemeSize;
}

export function PickerInputBase(props: PickerInputBaseProps) {
  const {
    ref,
    inputProps,
    wrapperProps,
    placeholder,
    popoverProps,
    // modalProps,
    dropdownType = "popover",
    children,
    formattedValue,
    dropdownHandlers,
    dropdownOpened,
    onClick,
    clearable,
    onClear,
    clearButtonProps,
    rightSection,
    shouldClear,
    readOnly,
    disabled,
    value,
    name,
    form,
    type,
    ...others
  } = useInputProps(props);

  const _rightSection =
    rightSection ||
    (clearable && shouldClear && !readOnly && !disabled ? (
      <CloseButton size="xs" onClick={onClear} {...clearButtonProps} />
    ) : null);

  const handleClose = () => {
    const isInvalidRangeValue =
      type === "range" && Array.isArray(value) && value[0] && !value[1];
    if (isInvalidRangeValue) {
      onClear();
    }

    dropdownHandlers.close();
  };

  return (
    <>
      <Input.Wrapper {...wrapperProps}>
        <Popover
          placement="bottom-start"
          opened={dropdownOpened}
          trapFocus
          returnFocus
          {...popoverProps}
          disabled={
            popoverProps?.disabled || dropdownType === "modal" || readOnly
          }
          onClose={() => {
            popoverProps?.onClose?.();
            handleClose();
          }}
        >
          <Popover.Target>
            {(ref2, events) => (
              <Input
                ref={useMergedRef(ref, ref2)}
                as="button"
                type="button"
                slots={{ input: "text-left" }}
                aria-label={formattedValue || placeholder}
                data-dates-input
                data-read-only={readOnly || undefined}
                disabled={disabled}
                rightSection={_rightSection}
                rightSectionPointerEvents={
                  clearable ? "auto" : inputProps.rightSectionPointerEvents
                }
                {...inputProps}
                {...others}
                {...events}
                onClick={(ev: any) => {
                  onClick?.(ev);
                  dropdownHandlers.toggle();
                  events.onClick?.(ev);
                }}
              >
                {formattedValue || (
                  <Input.Placeholder
                  // error={inputProps.error}
                  // className={(classNames as any)?.placeholder}
                  // style={(style as any)?.placeholder}
                  >
                    {placeholder}
                  </Input.Placeholder>
                )}
              </Input>
            )}
          </Popover.Target>

          <Popover.Dropdown data-dates-dropdown className="px-4 py-3">
            {children}
          </Popover.Dropdown>
        </Popover>
      </Input.Wrapper>
      <HiddenDatesInput value={value} name={name} form={form} type={type} />
    </>
  );
}
