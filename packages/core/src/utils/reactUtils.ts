import { Fragment, isValidElement } from "react";

/** 判断参数值是否为ReactElement且不是React.Fragment */
export function isReactElement(value: any): value is React.ReactElement {
  /* valid React elements are:
   * - Values produced by writing a JSX tag
   * - Values produced by calling createElement
   * Any other values, such as strings, numbers, boolean, arbitrary objects, arrays, portals created with createPortal are not React elements.
   */
  if (!isValidElement(value)) {
    return false;
  }

  if (value.type === Fragment) {
    return false;
  }

  return true;
}
