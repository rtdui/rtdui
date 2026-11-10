import { useId } from "@rtdui/hooks";
import { type FloatingPortalProps } from "@floating-ui/react";
import { PopoverContextProvider } from "./context";
import { Dropdown } from "./Dropdown";
import { Target } from "./Target";
import { usePopover, type UsePopoverOptions } from "./use-popover";
import { type ThemeColor } from "../theme.types";
import { type TransitionProps } from "../Transition";
import {
  ClearButton,
  NavigableList,
  type ParsedListData,
  type ListItem,
} from "./NavigableList";
import { useImperativeHandle } from "react";

export type PopoverHandle = {
  // 原始数据解析后的数据
  getParsedData: () => ParsedListData;
  // 原始数据解析后的展平数据
  getParsedFlatData: () => ListItem[];
  // 解析后的数据过滤后的数据
  getFilteredData: () => ParsedListData;
  // 解析后的数据过滤后的展平数据
  getFilteredFlatData: () => ListItem[];
  // 供外部调用，批量设置选中项（比如清空）
  setSelectItems: (item: ListItem[]) => void;
  // 供外部调用，对某一项进行选中
  handleSelect: (item: ListItem) => void;

  // 供外部调用，激活某索引项
  getActiveIndex: () => number | null;
  // 供外部调用，激活某索引项
  setActiveIndex: (index: number | null) => void;
  // 供外部调用，激活某索引项
  setSearchValue: (val: string) => void;
};

export interface PopoverProps extends UsePopoverOptions {
  ref?: React.Ref<PopoverHandle>;
  /** id base to create accessibility connections */
  id?: string;
  /** `Popover.Target` and `Popover.Dropdown` components */
  children?: React.ReactNode;

  // use to context
  /**
   * Determines whether dropdown and target elements should have accessible roles
   * @default true
   */
  withAria?: boolean;
  /**
   * background color of dropdown and arrow, default 'bg-base-100'
   * @default "base1"
   */
  dropdownBgColor?: ThemeColor;
  /**
   * dropdown within portal
   * @default true
   */
  withinPortal?: boolean;
  /** dropdown portal props while within portal */
  portalProps?: Omit<FloatingPortalProps, "children">;
  /**
   * dropdown trap focus (modal focus)
   * @default false
   */
  trapFocus?: boolean;
  /**
   * dropdown keep mounted
   * @default false
   */
  keepMounted?: boolean;
}

export function Popover(props: PopoverProps) {
  const {
    ref,
    id,
    children,

    dropdownBgColor = "base1",
    withinPortal = true,
    portalProps,
    trapFocus = false,
    keepMounted = false,
    disabled = false,

    opened,
    defaultOpened,
    onChange,
    onOpen,
    onClose,
    withArrow = false,
    withAria = true,
    closeByOutside = true,
    closeByEsc = true,
    toggleByTarget = true,
    openByHover = false,
    openByFocus = false,

    transitionProps = { transition: "fade", duration: 150 },

    placement,
    strategy,

    role,
    data,
    filter,
    multiple,
    multipleLimit,
    allowDeselect,
    hidePickedOptions,
    onSelectChange,
    withCheckIcon,
  } = props;

  const _id = useId(id);
  const popover = usePopover({
    opened,
    defaultOpened,
    onChange,
    onOpen,
    onClose,
    disabled,
    withArrow,
    withAria,
    closeByOutside,
    closeByEsc,
    toggleByTarget,
    openByHover,
    openByFocus,

    placement,
    strategy,

    transitionProps,

    role,
    data,
    filter,
    multiple,
    multipleLimit,
    allowDeselect,
    hidePickedOptions,
    onSelectChange,
    withCheckIcon,
  });

  useImperativeHandle(ref, () => ({
    // 原始数据解析后的数据
    getParsedData: () => popover.parsedData,
    // 原始数据解析后的展平数据
    getParsedFlatData: () => popover.parsedFlatedData,
    // 解析后的数据过滤后的数据
    getFilteredData: () => popover.filteredData,
    // 解析后的数据过滤后的展平数据
    getFilteredFlatData: () => popover.filteredFlatedData,
    handleSelect: popover.handleSelect,
    setSelectItems: popover.selectItems,
    setActiveIndex: popover.setActiveIndex,
    getActiveIndex: () => popover.activeIndex,
    setSearchValue: popover.setSearchValue,
  }));

  return (
    <PopoverContextProvider
      value={{
        getTargetId: () => `${_id}-target`,
        getDropdownId: () => `${_id}-dropdown`,
        dropdownBgColor,
        withinPortal,
        portalProps,
        trapFocus,
        keepMounted,
        ...popover,
      }}
    >
      {children}
    </PopoverContextProvider>
  );
}

Popover.Target = Target;
/** @deprecated use `Popover.Target` instand */
Popover.Trigger = Target;
Popover.Dropdown = Dropdown;
Popover.ClearButton = ClearButton;
Popover.NavigableList = NavigableList;
