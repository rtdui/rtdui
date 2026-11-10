import { cloneElement } from "react";
import { useFocusTrap, useMergedRef } from "@rtdui/hooks";
import { VisuallyHidden } from "../VisuallyHidden";
import { isReactElement } from "../utils";

export interface FocusTrapProps {
  /**
   * Element at which focus should be trapped, should support ref prop
   *
   * Note: If it is not a valid React Element, it will not work
   *
   * valid React elements are:
   * - Values produced by writing a JSX tag
   * - Values produced by calling createElement
   * Any other values, such as strings, numbers, boolean, arbitrary objects, arrays, portals created with createPortal are not React elements.
   */
  children: React.JSX.Element;

  /** Determines whether focus should be trapped within child element */
  active?: boolean;

  /** Prop that should be used to access component ref */
  refProp?: string;
}

/** 焦点围栏组件
 * 
 * 焦点捕获逻辑
    如果active属性为true,焦点会被捕获到孩子元素中
    当FocusTrap组件被挂载或当active属性由false变为true时,第一个带有data-autofocus特性的元素被聚焦
    如果没有data-autofocus特性的元素,则第一个支持键盘导航的元素被聚焦
    如果目标元素没有可聚焦元素或不支持ref,那么焦点围栏将不起作用
    当FocusTrap孩子元素之外的元素被聚焦时,焦点围栏停止工作
 */
export function FocusTrap(props: FocusTrapProps) {
  const { children, active = true, refProp = "ref" } = props;

  if (!isReactElement(children)) {
    return children;
  }

  const nestedRefProp = refProp.split(".");
  const isNestedRefProp = nestedRefProp.length > 1;

  // 当激活时,第一个具有data-autofocus特性的孩子会得到焦点, 否则第一个可焦点孩子获得焦点.
  const focusTrapRef = useFocusTrap(active);
  const mergedRef = useMergedRef(
    focusTrapRef,
    isNestedRefProp
      ? children.props[nestedRefProp[0]]?.[nestedRefProp[1]]
      : children.props[nestedRefProp[0]],
  );

  // 有且只有单个孩子元素才生效
  return cloneElement(children, {
    [nestedRefProp[0]]: isNestedRefProp
      ? { [nestedRefProp[1]]: mergedRef, ...children.props[nestedRefProp[0]] }
      : mergedRef,
  });
}

/** 这是一个特殊的组件,只渲染sr-only元素. 当对话框打开时不想让任何元素获取焦点, 可将它作为第一个孩子. */
export function FocusTrapInitialFocus(props: React.ComponentProps<"span">) {
  return <VisuallyHidden tabIndex={-1} data-autofocus {...props} />;
}

FocusTrap.InitialFocus = FocusTrapInitialFocus;
