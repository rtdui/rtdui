import {
  autoUpdate,
  arrow,
  flip,
  limitShift,
  offset,
  shift,
  size,
  useFloating,
  type UseFloatingReturn,
  type Placement,
  type Strategy,
  useClick,
  useDismiss,
  useRole,
  useInteractions,
  useHover,
  safePolygon,
  useFocus,
  useListNavigation,
  type UseTransitionStylesProps,
  useTransitionStyles,
} from "@floating-ui/react";
import { useUncontrolled } from "@rtdui/hooks";
import { useRef, useState } from "react";
import type { ListData, ListItem, ParsedListData } from "./NavigableList/types";
import {
  defaultFilter,
  filterPickedValues,
  isObjectGroupList,
  parseListData,
} from "./NavigableList/utils";
import { presetTransitions } from "./presetTransitions";

type Transition = Omit<UseTransitionStylesProps, "duration">;
type TransitionType = keyof typeof presetTransitions | Transition;

type TransitionProps = {
  transition?: TransitionType;
  duration?: number;
};

export interface UsePopoverOptions {
  opened?: boolean;
  defaultOpened?: boolean;
  onChange?: (opened: boolean) => void;
  onClose?: () => void;
  onOpen?: () => void;
  disabled?: boolean;
  withAria?: boolean;
  withArrow?: boolean;
  openByHover?: boolean;
  openByFocus?: boolean;
  closeByEsc?: boolean;
  closeByOutside?: boolean;
  toggleByTarget?: boolean;
  strategy?: Strategy;
  placement?: Placement;

  //#region useListNavigation配合的属性
  transitionProps?: TransitionProps;
  /**
   * 组件的模式类型, 该属性不仅指定了弹出框的ARIA特性, 也决定了是否启用列表导航, 当值为"menu"|"listbox"|"select"|"combobox"则自动启用列表导航模式:
   * - 必须提供`data`属性
   * - 支持键盘打开: ArrowDown, ArrowUp
   * - 支持键盘导航: ArrowDown, ArrowUp
   * - 支持键盘选定: Space 或 Enter
   *
   * 尤其当指定为"combobox"时, 会有很大的不同:
   * - 下拉框只能由鼠标动作打开, 会忽略键盘动作(Space和Enter), 这是为了防止多选时自动关闭。
   * - 列表导航使用虚拟焦点模式, 这是为了防止引用元素输入时切换焦点导致无法连续输入。
   *
   * 提示: 在焦点元素上的按下Space或Enter派发click事件是浏览器的默认行为。
   */
  role?:
    // Native ARIA roles
    | "dialog"
    | "tooltip"
    | "menu" // enable list navigable
    | "listbox" // enable list navigable
    | "grid"
    | "tree" // enable tree navigable
    // Custom component roles
    | "alertdialog"
    | "label"
    | "select" // enable list navigable
    | "combobox"; // enable list navigable
  /** Data displayed in the dropdown while role is "navigable" */
  data?: ListData;
  /**
   * 自定义过滤函数, 如果不指定则使用默认的过滤函数
   * 注意： 这个函数必须返回二元组, 第一项为过滤后的数据(结构与data参数相同), 第二项为过滤后的展平数据
   */
  filter?: (
    data: ParsedListData,
    search: string,
  ) => [ParsedListData, ListItem[]];

  //#region about multiple
  /** whether to allow multiple while role is "navigable" */
  multiple?: boolean;
  multipleLimit?: number;
  /** whether to allow deselect while role is "navigable" */
  allowDeselect?: boolean;
  hidePickedOptions?: boolean;
  //#endregion
  /** whether to return focus to input while select item */
  returnFocusOnSelect?: boolean;
  /** When select changed emit while role is "navigable" */
  onSelectChange?: (item: ListItem[]) => void;
  /**
   * whether to show check icon while item is selected
   * Components such as `AutoComplate` or `TagsInput` are not necessary, as they are only prompts for input rather than selection
   */
  withCheckIcon?: boolean;
  //#endregion
}

export function usePopover(options: UsePopoverOptions) {
  const {
    opened,
    defaultOpened,
    onChange,
    disabled,
    //#region useFloating options
    strategy,
    placement = "bottom-start",
    //#endregion useFloating options
    withAria,
    withArrow,
    onClose,
    onOpen,
    closeByEsc = true,
    closeByOutside = true,
    toggleByTarget = true,
    openByHover = false,
    openByFocus = false,

    transitionProps = { transition: "fade", duration: 150 },

    role: roleProp,
    data,
    filter,
    multiple,
    multipleLimit,
    allowDeselect,
    hidePickedOptions,

    returnFocusOnSelect,
    onSelectChange,
    withCheckIcon,
  } = options;

  function getTransition(
    transitionProps?: TransitionProps,
  ): UseTransitionStylesProps {
    if (!transitionProps) {
      return {};
    }
    const transitionType = transitionProps.transition;
    if (typeof transitionType === "string") {
      if (!(transitionType in presetTransitions)) {
        return {};
      }
      const presetTransition: Transition = presetTransitions[transitionType];
      return {
        common: presetTransition.common,
        initial: presetTransition.initial,
        open: presetTransition.open,
        duration: transitionProps.duration,
      };
    }

    return { ...transitionType, duration: transitionProps.duration };
  }

  const transitionOptions = getTransition(transitionProps);

  const _multipleLimit = multipleLimit ?? Number.POSITIVE_INFINITY;

  const [_opened, setOpened, isControlled] = useUncontrolled({
    value: opened,
    defaultValue: defaultOpened,
    finalValue: false,
    onChange,
  });

  const close = () => {
    if (_opened) {
      setOpened(false);
      onClose?.();
    }
  };

  const toggle = () => {
    if (_opened) {
      setOpened(false);
      onClose?.();
    } else {
      setOpened(true);
      onOpen?.();
    }
  };

  const handleOpenedChange = (opened: boolean) => {
    setOpened(opened);
    if (opened) {
      onOpen?.();
    } else {
      onClose?.();
    }
  };

  const arrowRef = useRef<SVGSVGElement | null>(null);

  const floating: UseFloatingReturn<Element> = useFloating({
    transform: false, // 防止与transition过渡动画冲突
    open: _opened,
    onOpenChange: handleOpenedChange,
    strategy,
    placement,
    whileElementsMounted: autoUpdate,
    middleware: [
      offset(8), // 需要为箭头留出空间
      flip({
        crossAxis: placement.includes("-"),
        padding: 5,
      }),
      shift({ limiter: limitShift(), padding: 8 }),
      size({
        apply({ availableWidth, availableHeight, elements, rects }) {
          Object.assign(elements.floating.style, {
            // 弹出框的最小宽度为触发元素的宽度
            minWidth: `${rects.reference.width}px`,
            // maxWidth:
            //   availableWidth >= elements.floating.scrollWidth
            //     ? ""
            //     : `${availableWidth}px`,
            // // 根据availableWidth或availableHeight设置最大宽度或最大高度可能会与flip冲突。
            // maxHight:
            //   availableHeight >= elements.floating.scrollHeight
            //     ? ""
            //     : `${availableHeight}px`,
          });
        },
      }),
      withArrow &&
        arrow({
          element: arrowRef,
          padding: 10, // 留出弹出框的圆角区域
        }),
    ],
  });

  const { context } = floating;

  // This Hook returns event handler props to the reference element.
  const hover = useHover(context, {
    enabled: !disabled && openByHover, // 默认:true
    mouseOnly: false, // 默认:false， 只允许鼠标输入,忽略触摸和笔指针输入。
    delay: 0, // 默认:0
    // 可使用内置的安全多边形, 默认为从触发元素的离开点到弹出框的近边组成的三角形.
    // 这样可确保在触发元素,安全多边形,弹出框之间移动不会关闭.
    handleClose: safePolygon(), // 默认:null,
  });
  // This Hook returns event handler props.
  const focus = useFocus(context, {
    enabled: !disabled && openByFocus, // 默认:true
    visibleOnly: true, // 默认:true
  });
  // This Hook returns event handler props to the reference element.
  // 启用时, 当指定的鼠标动作或键盘的Space键或Enter键触发打开
  const click = useClick(context, {
    enabled: !disabled, // 默认:true, 受控模式下禁用点击打开.
    event: "click", // 默认:"click", 指定鼠标的动作, 键盘仍按常规运作。
    //// 当Target为button时要注意`toggle`属性与Space键和Enter键默认行为的影响
    //// 元素的keyDown事件有默认行为：
    //// - 如果当前焦点元素是<button>、<input type="button">这类原生表单控件时, Space键和Enter键会触发点击。
    //// - 否则, 会为Space键触发最近滚动容器的按视口尺寸滚动, Enter键没有默认动作
    toggle: toggleByTarget, // 默认:true, 重复点击时切换打开状态. 当为true时会忽略useDismiss中`referencePress`.
    ignoreMouse: false, // 默认:false, 忽略鼠标事件, 比如使用了 useHover(), 键盘触发不影响(如果可用的话)
    //// 为非button元素添加键盘Space和Enter键触发打开/关闭。
    //// 对于button元素浏览器自动具有Space和Enter键触发click的默认行为
    //// 对于input元素只为其添加Enter键, 忽略Space键以防止与用户输入冲突。
    //// 同理对于textarea元素不会其添加Enter键和Space键以防止与用户输入冲突。
    //// Space键是在keyUp事件中实现的, Enter键是在keyDown事件中实现的
    // keyboardHandlers: roleProp === "combobox" ? false : true, // 默认:true
    stickIfOpen: true, // 默认:true, 当已由其它事件(如useHover,useFocus)打开, 首次点击维持打开状态
  });
  // This Hook returns event handler props to the reference and floating elements
  const dismiss = useDismiss(context, {
    enabled: true, // 默认:true
    escapeKey: closeByEsc, // 默认:true
    referencePress: false, // 默认:false, 点击触发器元素自身是否关闭弹出框
    referencePressEvent: "click", // 默认:"pointerdown", pointerdown -> touchstart -> pointerup -> touchend -> mousedown -> mouseup -> click
    outsidePress: closeByOutside, // 默认:true
    // 防止移动端手指滚动时会触发关闭
    outsidePressEvent: "click",
    ancestorScroll: false, // 默认:false, 祖先滚动容器滚动时是否关闭
  });
  // This Hook returns ARIA attribute props to the reference and floating elements
  const role = useRole(context, {
    enabled: withAria, // 默认 true
    role: roleProp, // 默认 dialog
  });
  // 过渡样式, 需自主为元素附加样式
  const { isMounted, styles: transitionStyles } = useTransitionStyles(
    context,
    transitionOptions,
  );

  //#region for FloatingList
  const [searchValue, setSearchValue] = useState("");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  // const [selectedIndexes, setSelectedIndexes] = useState<number[]>([]);
  const [selectedItems, setSelectedItems] = useState<ListItem[]>([]);

  const parsedData = parseListData(data);
  const isGroupData = isObjectGroupList(parsedData);
  const parsedFlatedData = isGroupData
    ? parsedData.flatMap((d) =>
        d.items.map((dd: ListItem) => ({ ...dd, group: d.group })),
      )
    : parsedData;

  let [filteredData, filteredFlatedData] =
    multiple && hidePickedOptions
      ? filterPickedValues({
          data: parsedData,
          value: selectedItems.map((d) => d.value!),
        })
      : [parsedData, parsedFlatedData];

  const _filter = filter ?? defaultFilter;
  [filteredData, filteredFlatedData] = _filter(
    filteredData ?? [],
    searchValue ?? "",
  );

  const listRef = useRef<Array<HTMLElement | null>>([]);

  // 键盘选择和鼠标选择都会归集到此处理函数中
  const handleSelect = (item: ListItem) => {
    if (allowDeselect && selectedItems.some((d) => d.label === item.label)) {
      const newVal = multiple
        ? selectedItems.filter((d) => d.label !== item.label)
        : [];
      selectItems(newVal);
    } else {
      if (multiple && selectedItems.length + 1 > _multipleLimit) {
        return;
      }
      if (multiple && selectedItems.some((d) => d.label === item.label)) {
        return;
      }
      const newVal = multiple ? [...selectedItems, item] : [item];
      selectItems(newVal);
    }
    // 重置搜索值
    setSearchValue("");
    // 应由组件决定是否应该关闭, 比如多选时就不要关闭
    // setOpened(false);
  };

  const selectItems = (items: ListItem[]) => {
    setSelectedItems(items);
    onSelectChange?.(items);
  };

  const listNav = useListNavigation(context, {
    enabled:
      roleProp === "menu" ||
      roleProp === "listbox" ||
      roleProp === "combobox" ||
      roleProp === "select",
    // selectedIndex: roleProp === "select" ? selectedIndex : undefined,
    listRef,
    activeIndex: activeIndex,
    onNavigate: setActiveIndex,
    virtual: roleProp === "combobox",
    loop: true,
  });
  //#endregion for FloatingList

  // Merge all the interactions into prop getters
  const { getReferenceProps, getFloatingProps, getItemProps } = useInteractions(
    [listNav, focus, hover, click, dismiss, role],
  );

  return {
    ...floating,
    controlled: isControlled,
    opened: _opened,
    setOpened,
    close,
    toggle,
    withArrow,
    arrowRef,
    getReferenceProps,
    getFloatingProps,
    getItemProps,
    closeByEsc,
    closeByOutside,
    openByHover,
    openByFocus,
    disabled,

    // useTransitionStyles的结果
    isMounted,
    transitionStyles,

    role: roleProp,
    data,
    multiple,
    returnFocusOnSelect,
    searchValue,
    setSearchValue,
    withCheckIcon,
    parsedData,
    parsedFlatedData,
    filteredData,
    filteredFlatedData,

    listRef,
    activeIndex,
    setActiveIndex,
    // selectedIndexes,
    selectedItems,

    handleSelect,
    selectItems,
  };
}
