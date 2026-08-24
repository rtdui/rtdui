import { useMergedRef } from "@rtdui/hooks";
import { usePopoverContext } from "./context";
import { cloneReactElement } from "../utils";

export interface TargetProps {
  /** Target element */
  children: React.JSX.Element;
  /**
   * Key of the prop that child should be used to access element ref
   * @default "ref"
   */
  refProp?: string;
  /**
   * aria-haspopup value
   * @default "dialog"
   */
  popupType?: "menu" | "listbox" | "tree" | "grid" | "dialog";
}

export function Target(props: TargetProps) {
  const { children, refProp = "ref", popupType = "dialog" } = props;
  const ctx = usePopoverContext();
  const mergedRef = useMergedRef(
    ctx.refs.setReference,
    (children as any)?.props?.[refProp],
  );

  const ariaProps = ctx.withAria
    ? {
        "aria-haspopup": popupType,
        "aria-expanded": ctx.opened,
        "aria-controls": ctx.getDropdownId(),
        id: ctx.getTargetId(),
      }
    : {};

  return cloneReactElement(children, {
    ...ariaProps,
    [refProp]: mergedRef,
    ...ctx.getReferenceProps(),
  });
}
