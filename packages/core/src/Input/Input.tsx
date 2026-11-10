import clsx from "clsx";
import TextareaAutosize from "react-textarea-autosize";
import { useInputWrapperContext } from "./context";
import { InputDescription } from "./InputDescription/InputDescription";
import { InputError } from "./InputError/InputError";
import { InputLabel } from "./InputLabel/InputLabel";
import { InputPlaceholder } from "./InputPlaceholder/InputPlaceholder";
import { InputWrapper } from "./InputWrapper/InputWrapper";
import { type PolymorphicComponentProps } from "../Polymorphic";
import type { ThemeSemanticColor, ThemeBaseSize } from "../theme.types";
import { type CSSProperties } from "react";

export interface InputOwnProps {
  /** Content section rendered on the left side of the input */
  leftSection?: React.ReactNode;
  /** Sets `pointer-events` styles on the `leftSection` element
   * @default "none"
   */
  leftSectionPointerEvents?: "none" | "auto";
  /** Content section rendered on the right side of the input */
  rightSection?: React.ReactNode;
  /** Sets `pointer-events` styles on the `rightSection` element
   * @default "none"
   */
  rightSectionPointerEvents?: "none" | "auto";
  /** Props passed down to the root element of the `Input` component */
  containerProps?: Record<string, any>;

  /** Sets `required` attribute on the `input` element */
  required?: boolean;

  /** Sets `disabled` attribute on the `input` element */
  disabled?: boolean;

  /** Controls input `height` and horizontal `padding`
   * @default "sm"
   */
  size?: ThemeBaseSize;

  /** Determines whether the input should have `cursor: pointer` style
   * @default false
   */
  pointer?: boolean;

  /** Determines whether the input should have error styles and `aria-invalid` attribute */
  error?: React.ReactNode;

  /** Whether `textarea` is resizable, when as is textarea
   * @default false
   */
  resize?: boolean;

  /** Determines whether `aria-` and other accessibility attributes should be added to the input
   * @default true
   */
  withAria?: boolean;

  /** input variant
   * @default "default"
   */
  variant?: "default" | "ghost";

  color?: ThemeSemanticColor;

  slots?: {
    container?: string;
    input?: string;
  };
  sytleSlots?: {
    container?: CSSProperties;
    input?: CSSProperties;
  };
}

// Merge own props with others inherited from the underlying element type
export type InputProps<E extends React.ElementType> = PolymorphicComponentProps<
  E,
  InputOwnProps
>;

const defaultElement = "input";

/** 多态组件 */
export function Input<E extends React.ElementType = typeof defaultElement>(
  props: InputProps<E>,
) {
  const {
    as: Component = defaultElement,
    ref,
    className,
    style,
    required,
    size = "sm",
    containerProps,
    error,
    disabled,
    leftSection,
    leftSectionPointerEvents,
    rightSection,
    rightSectionPointerEvents,
    variant = "outline",
    pointer = false,
    resize = false,
    id,
    withAria = true,
    withErrorStyles = true,
    color,
    slots,
    sytleSlots,
    ...other
  } = props;

  const ctx = useInputWrapperContext();

  const ariaAttributes = withAria
    ? {
        required,
        disabled,
        "aria-invalid": !!error,
        "aria-describedby": ctx?.describedBy,
        id: ctx?.inputId || id,
      }
    : {};

  const isTextarea =
    Component === "textarea" ||
    Component === (TextareaAutosize as React.ElementType<any, any>);
  const isInput = Component === "input";

  const _className = clsx(
    // 覆写.input和.textarea样式类中设置的width, 将width改为min-width以支持宽度超出后能自动扩展
    "min-w-[clamp(3rem,20rem,100%)] w-auto",
    // 内部元素移除焦点样式, 覆盖到非input或textarea的情况
    "**:focus:outline-0 **:focus-visible:outline-0 **:focus-within:outline-0",
    {
      // 组件时多态的,当不是input或textarea组件时, 将daisyUI为.input设置的height改为min-height以支持高度超出后能自动扩展
      "min-h-(--size) h-auto": !isInput && !isTextarea,

      input: !isTextarea,
      "input-neutral": !isTextarea && color === "neutral",
      "input-primary": !isTextarea && color === "primary",
      "input-secondary": !isTextarea && color === "secondary",
      "input-accent": !isTextarea && color === "accent",
      "input-info": !isTextarea && color === "info",
      "input-success": !isTextarea && color === "success",
      "input-warning": !isTextarea && color === "warning",
      "input-error": (!isTextarea && color === "error") || !!error,

      "input-ghost": !isTextarea && variant === "ghost",

      "input-xs": !isTextarea && size === "xs",
      "input-sm": !isTextarea && size === "sm",
      "input-md": !isTextarea && size === "md",
      "input-lg": !isTextarea && size === "lg",
      "input-xl": !isTextarea && size === "xl",

      //#region textarea
      //// 重置daisyUI为.textarea设置的min-height, 当使用TextareaAutosize时它只会设置了height, 它可能会小于这个min-height
      //// 当使用CSS的field-sizing时, 组件它会在style中设置min-height
      "min-h-auto": isTextarea,
      textarea: isTextarea,
      "textarea-neutral": isTextarea && color === "neutral",
      "textarea-primary": isTextarea && color === "primary",
      "textarea-secondary": isTextarea && color === "secondary",
      "textarea-accent": isTextarea && color === "accent",
      "textarea-info": isTextarea && color === "info",
      "textarea-success": isTextarea && color === "success",
      "textarea-warning": isTextarea && color === "warning",
      "textarea-error": (isTextarea && color === "error") || !!error,

      "textarea-ghost": isTextarea && variant === "ghost",

      // daisyUI的textarea的size不决定文本框的大小, 只影响字体大小.
      "textarea-xs": isTextarea && size === "xs",
      "textarea-sm": isTextarea && size === "sm",
      "textarea-md": isTextarea && size === "md",
      "textarea-lg": isTextarea && size === "lg",
      "textarea-xl": isTextarea && size === "xl",

      "resize-none": isTextarea && !resize,
      //#endregion

      "cursor-pointer": pointer && !disabled,
      "cursor-not-allowed!": disabled,
      "text-error placeholder:text-error": !!error,
    },
  );

  return leftSection || rightSection ? (
    // 左侧和右侧组件只能使用绝对定位方式, 不能使用daisyUI的flex+:foucs-within方式,
    // 虽然在视觉上一样, 但事件目标确不同, 当以input作为Popover的触发元素时, 点击左侧或右侧组件不能触发下拉
    <div
      {...containerProps}
      className={clsx(
        "input-section-container relative px-0",
        _className,
        containerProps?.className,
        slots?.container,
      )}
      style={{
        ...containerProps?.style,
        ...sytleSlots?.container,
      }}
      // {...others}
    >
      {leftSection && (
        <div
          className={clsx(
            "absolute top-0 bottom-0 left-0 w-(--size) flex justify-center items-center pointer-events-none",
            {
              "[&]:pointer-events-auto":
                leftSectionPointerEvents === "auto" && !disabled,
            },
          )}
        >
          {leftSection}
        </div>
      )}
      <Component
        ref={ref}
        required={required}
        disabled={disabled}
        className={clsx(
          "flex-1 self-stretch px-3",
          {
            "flex items-center": !isInput && !isTextarea,
            "[&&]:pl-(--size)": leftSection,
            "[&&]:pr-(--size)": rightSection,
            "resize-none": !resize && isTextarea,
            "cursor-pointer": !disabled && pointer,
          },
          className,
          slots?.input,
        )}
        style={{
          ...style,
          ...sytleSlots?.input,
        }}
        {...other}
        {...ariaAttributes}
      />
      {rightSection && (
        <div
          className={clsx(
            "absolute top-0 bottom-0 right-0 w-(--size) flex justify-center items-center pointer-events-none",
            {
              "[&]:pointer-events-auto":
                rightSectionPointerEvents === "auto" && !disabled,
            },
          )}
        >
          {rightSection}
        </div>
      )}
    </div>
  ) : (
    <Component
      ref={ref}
      disabled={disabled}
      required={required}
      className={clsx(_className, className, slots?.input)}
      style={{
        ...style,
        ...sytleSlots?.input,
      }}
      {...other}
      {...ariaAttributes}
    />
  );
}

Input.Wrapper = InputWrapper;
Input.Label = InputLabel;
Input.Error = InputError;
Input.Description = InputDescription;
Input.Placeholder = InputPlaceholder;
