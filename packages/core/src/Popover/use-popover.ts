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
} from "@floating-ui/react";
import { useUncontrolled } from "@rtdui/hooks";
import { useRef } from "react";

export interface UsePopoverOptions {
  opened?: boolean;
  defaultOpened?: boolean;
  onChange?: (opened: boolean) => void;
  onClose?: () => void;
  onOpen?: () => void;
  withArrow?: boolean;
  openByHover?: boolean;
  openByFocus?: boolean;
  closeByEsc?: boolean;
  closeByOutside?: boolean;
  toggleByTarget?: boolean;
  strategy?: Strategy;
  placement?: Placement;
}

export function usePopover(options: UsePopoverOptions) {
  const {
    opened,
    defaultOpened,
    onChange,
    //#region useFloating options
    strategy,
    placement = "bottom-start",
    //#endregion useFloating options
    withArrow,
    onClose,
    onOpen,
    closeByEsc = true,
    closeByOutside = true,
    toggleByTarget = true,
    openByHover = false,
    openByFocus = false,
  } = options;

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

  const handleChange = (opened: boolean) => {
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
    onOpenChange: handleChange,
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
            maxWidth:
              availableWidth >= elements.floating.scrollWidth
                ? ""
                : `${availableWidth}px`,
            maxHight:
              availableHeight >= elements.floating.scrollHeight
                ? ""
                : `${availableHeight}px`,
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
  const hover = useHover(context, {
    enabled: !isControlled && openByHover, // 默认:true
    mouseOnly: false, // 默认:false， 只允许鼠标输入,忽略触摸和笔指针输入。
    delay: 0, // 默认:0
    // 可使用内置的安全多边形, 默认为从触发元素的离开点到弹出框的近边组成的三角形.
    // 这样可确保在触发元素,安全多边形,弹出框之间移动不会关闭.
    handleClose: safePolygon(), // 默认:null,
  });
  const focus = useFocus(context, {
    enabled: !isControlled && openByFocus, // 默认:true
    visibleOnly: true, // 默认:true
  });
  const click = useClick(context, {
    enabled: !isControlled, // 默认:true, 受控模式下禁用点击打开.
    event: "click", // 默认:"click"
    toggle: toggleByTarget, // 默认:true, 重复点击时切换打开状态. 该属性为true时会忽略useDismiss中referencePress.
    ignoreMouse: false, // 默认:false, 忽略鼠标事件, 比如使用了 useHover(), 键盘触发不影响(如果可用的话)
    keyboardHandlers: true, // 默认:true, 键盘的Enter和Space打开
    stickIfOpen: true, // 默认:true, 当已由其它事件(如useHover,useFocus)打开, 首次点击维持打开状态
  });
  const dismiss = useDismiss(context, {
    enabled: true, // 默认:true
    escapeKey: closeByEsc, // 默认:true
    referencePress: false, // 默认:false, 点击触发器元素自身是否关闭弹出框
    referencePressEvent: "click", // 默认:"pointerdown", pointerdown -> touchstart -> pointerup -> touchend -> mousedown -> mouseup -> click
    outsidePress: closeByOutside, // 默认:true
    // 防止移动端手指滚动时会触发关闭
    outsidePressEvent: "click",
    ancestorScroll: false, // 默认:false
  });
  const role = useRole(context, {
    enabled: true, // 默认 true
    role: "dialog", // 默认 dialog
  });

  // Merge all the interactions into prop getters
  const { getReferenceProps, getFloatingProps } = useInteractions([
    focus,
    hover,
    click,
    dismiss,
    role,
  ]);

  return {
    ...floating,
    controlled: isControlled,
    opened: _opened,
    close,
    toggle,
    withArrow,
    arrowRef,
    getReferenceProps,
    getFloatingProps,
    closeByEsc,
    closeByOutside,
    openByHover,
    openByFocus,
  };
}
