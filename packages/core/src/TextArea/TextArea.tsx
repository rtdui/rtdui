import clsx from "clsx";
import TextareaAutosize from "react-textarea-autosize";
import { InputBase, type InputBaseOwnProps } from "../InputBase";
import { useIsomorphicEffect } from "@rtdui/hooks";
import { useState } from "react";

export interface TextAreaProps
  extends
    Omit<InputBaseOwnProps, "size">,
    Omit<React.ComponentProps<"textarea">, "color"> {
  /** Determines whether the textarea height should grow with its content
   * @default false
   */
  autosize?: boolean;
  /** Minimum rows of autosize textarea, ignored if `autosize` prop is not set
   * @default 2
   */
  minRows?: number;
  /** Maximum rows for autosize textarea to grow, ignored if `autosize` prop is not set
   * @default Infinity
   */
  maxRows?: number;
  /** Controls `resize` CSS property
   * @default false
   */
  resize?: boolean;
}

/** TextArea继承了textarea的所有属性 */
export function TextArea(props: TextAreaProps) {
  const {
    ref,
    autosize = false,
    minRows = 2,
    maxRows,
    resize = false,
    className,
    ...other
  } = props;

  const [isSupportCssFieldSizing, setIsSupportCssFieldSizing] = useState(false);
  useIsomorphicEffect(() => {
    const supportedCssFieldSizing = CSS.supports("field-sizing", "content");
    setIsSupportCssFieldSizing(supportedCssFieldSizing);
  }, []);

  const autosizeProps =
    autosize && !isSupportCssFieldSizing ? { minRows, maxRows } : {};

  return (
    <InputBase
      as={autosize && !isSupportCssFieldSizing ? TextareaAutosize : "textarea"}
      ref={ref}
      size="md" // 固定为md
      {...other}
      slots={{
        input: clsx(
          "py-2",
          {
            "field-sizing-content": autosize && isSupportCssFieldSizing,
          },
          className,
        ),
      }}
      sytleSlots={
        autosize && isSupportCssFieldSizing
          ? {
              input: {
                minHeight:
                  autosize && isSupportCssFieldSizing
                    ? `${minRows * 17.5 + 18}px`
                    : undefined,
                height: "auto",
                maxHeight:
                  autosize && isSupportCssFieldSizing && maxRows !== undefined
                    ? `${maxRows * 17.5 + 18}px`
                    : undefined,
              },
            }
          : undefined
      }
      resize={resize}
      {...autosizeProps}
    />
  );
}
