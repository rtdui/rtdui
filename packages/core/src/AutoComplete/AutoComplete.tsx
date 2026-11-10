import { useId, useRef, useState } from "react";
import { useMergedRef, useUncontrolled } from "@rtdui/hooks";
import clsx from "clsx";
import {
  NavigableList,
  type ListData,
  type ListItem,
} from "../Popover/NavigableList";
import { TextInput, type TextInputProps } from "../TextInput";
import { Popover, type PopoverHandle } from "../Popover";
import { type UsePopoverOptions } from "../Popover/use-popover";

export interface AutoCompleteProps extends Omit<
  TextInputProps,
  "defaultValue" | "value" | "onChange"
> {
  defaultValue?: string;
  value?: string;
  onChange?: (val: string) => void;

  data: ListData;
  /**
   * 自定义过滤函数, 如果不指定则使用默认的过滤函数
   * 注意： 这个函数必须返回二元组, 第一项为过滤后的对象结构的数据(维持分组结构), 第二项为过滤后分组展平的数据
   */
  filter?: UsePopoverOptions["filter"];
  onItemClick?: (item: ListItem) => void;
  openOnFocus?: boolean;
  openOnClick?: boolean;
}

/** AutoComplete是一个典型的combobox(input + popup listbox) */
export function AutoComplete(props: AutoCompleteProps) {
  const {
    defaultValue,
    value,
    disabled,
    readOnly,
    onChange,
    onKeyDown,
    onFocus,
    onClick,

    data,
    filter,
    openOnFocus,
    openOnClick,
    onItemClick,
    ...other
  } = props;

  const [inputValue, setInputValue] = useUncontrolled({
    defaultValue,
    value,
    finalValue: "",
    onChange,
  });

  const [opened, setOpened] = useState(false);
  const popoverRef = useRef<PopoverHandle>(null);

  const handleInputChange = (ev: React.ChangeEvent<HTMLInputElement>) => {
    const val = ev.target.value;
    setInputValue(val);
    if (val) {
      setOpened(true);
      // 输入值作为搜索值
      popoverRef.current!.setSearchValue(val);
      popoverRef.current!.setActiveIndex(0);
      // 输入值作为搜索值
    } else {
      setOpened(false);
    }
  };

  // 当选择的列表项修改时
  const handleSelectChange = (items: ListItem[] | null) => {
    if (items && items.length > 0) {
      setInputValue(items[0].label);
    }
    setOpened(false);
  };

  return (
    <Popover
      ref={popoverRef}
      disabled={disabled || readOnly}
      opened={opened}
      onChange={setOpened}
      role="combobox" // combobox采用虚拟焦点模式
      data={data}
      // 列表项选择改变时(列表项点击或按回车键)设置输入框的值
      onSelectChange={handleSelectChange}
    >
      <Popover.Target>
        {(ref, events) => (
          <TextInput
            ref={useMergedRef(ref, other.ref)}
            {...other}
            {...events}
            disabled={disabled}
            readOnly={readOnly}
            value={inputValue}
            onChange={(ev) => {
              handleInputChange(ev);
              onChange?.(ev.target.value);
              events.onChange?.(ev);
            }}
            aria-autocomplete="list"
          />
        )}
      </Popover.Target>
      <Popover.Dropdown>
        <NavigableList />
      </Popover.Dropdown>
    </Popover>
  );
}

interface ItemProps extends React.ComponentProps<"div"> {
  active: boolean;
}
function Item(props: ItemProps) {
  const { active, children, className, ...other } = props;
  const id = useId();
  return (
    <div
      role="option"
      id={id}
      aria-selected={active}
      {...other}
      className={clsx(
        "text-nowrap py-1.5 px-3 rounded-md text-sm",
        {
          "bg-base-300": active,
        },
        className,
      )}
    >
      {children}
    </div>
  );
}
