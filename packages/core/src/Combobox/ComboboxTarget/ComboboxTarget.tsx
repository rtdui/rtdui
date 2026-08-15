import { useMergedRef } from "@rtdui/hooks";
import { Popover } from "../../Popover";
import { useComboboxContext } from "../context";
import { useComboboxTargetProps } from "./use-combobox-target-props";
import { type TargetProps } from "../../Popover/Target";
import { cloneReactElement } from "../../utils";

export interface ComboboxTargetProps extends TargetProps {
  /** Determines whether component should respond to keyboard events, `true` by default */
  withKeyboardNavigation?: boolean;

  /** Determines whether the target should have `aria-` attributes, `true` by default */
  withAriaAttributes?: boolean;

  /** Determines whether the target should have `aria-expanded` attribute, `false` by default */
  withExpandedAttribute?: boolean;

  /** Determines which events should be handled by the target element.
   * `button` target type handles `Space` and `Enter` keys to toggle dropdown opened state.
   * `input` by default.
   * */
  targetType?: "button" | "input";

  /** Input autocomplete attribute */
  autoComplete?: string;
}

export function ComboboxTarget(props: ComboboxTargetProps) {
  const {
    children,
    refProp = "ref",
    withKeyboardNavigation = true,
    withAriaAttributes = true,
    withExpandedAttribute = false,
    targetType = "input",
    autoComplete = "off",
    ...others
  } = props;

  const ctx = useComboboxContext();

  const targetProps = useComboboxTargetProps({
    targetType,
    withAriaAttributes,
    withKeyboardNavigation,
    withExpandedAttribute,
    onKeyDown: (children.props as any).onKeyDown,
    autoComplete,
  });

  const clonedElement = cloneReactElement(children, {
    ...targetProps,
    ...others,
    [refProp]: useMergedRef(
      (children as any)?.props?.[refProp],
      ctx.store.targetRef,
    ),
  });

  return <Popover.Target>{clonedElement}</Popover.Target>;
}
