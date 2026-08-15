import { Fragment, isValidElement, cloneElement } from "react";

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

/**
 * 该函数与React的cloneElement区别在于: 如果element参数值如果不是React元素则会抛出异常.  
 * 通常用于为组件的children附加必须的额外属性的场景时使用.
 * 
 * 使用该函数等价于:
 * ```ts
   if(!isValidElement(children)) {
     throw new Error("The children of the component should be an element");
   }
   if (element.type === Fragment) {
     throw new Error("Fragment as children is not supported");
   }
   cloneElement(children, props);  
   ```

   如果孩子是否是React元素是可选的:
   ```ts
   isReactElement(children) ? cloneReactElement(children,) : children
   // 或者完全等价形式:
   isReactElement(children) ? cloneElement(children,) : children
   ```
 */
export function cloneReactElement(
  element: React.ReactNode,
  props?: Record<string, any>,
  ...children: React.ReactNode[]
) {
  if (!isReactElement(element)) {
    throw new Error(
      "The children of the component should be an element. Fragments and primitive values are not supported",
    );
  }

  return cloneElement(element, props, ...children);
}
