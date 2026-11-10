import { useId, useMergedRef } from "@rtdui/hooks";
import clsx from "clsx";
import { useRef } from "react";
import { CloseButton } from "../CloseButton";
import type { ThemeBaseSize } from "../theme.types";
import { showConfirm } from "./showModal";

export interface ModalProps extends Omit<
  React.ComponentProps<"dialog">,
  "title" | "onClose"
> {
  /** Modal size */
  size?: ThemeBaseSize | "auto" | "fullScreen";
  /** Modal title */
  title?: React.ReactNode;
  /** Determines whether the close button should be rendered
   * @default true
   */
  withCloseButton?: boolean;
  /** 是否点击外部关闭
   * @default false
   */
  closeByOutsideClick?: boolean;
  /** 是否键盘的ESC键关闭
   * @default false
   */
  closeByEsc?: boolean;

  /** 显示位置
   * @default "middle"
   */
  position?: "top" | "middle" | "bottom" | "start" | "end";

  /** add custom actions in actions bar */
  actions?: React.ReactNode;

  /** add custom actions in actions bar */
  isDirty?: () => boolean;
  /** add custom actions in actions bar */
  dirtyConfirmText?: string;

  /** Modal content */
  children?: React.ReactNode;

  onClose?: (returnValue: string) => void;

  slots?: {
    title?: string;
    body?: string;
    action?: string;
  };
}

/*
 * 原生dialog有几种方式关闭:
 * - 特定于平台的用户操作, 如ESC键,解除手势等. 会触发onCancel事件. Bug: 按两次ESC, 第一次可阻止,第二次不会阻止.
 * - 调用HTMLDialogElement实例上的requestClose()方法. 会触发onCancel事件
 * - 调用HTMLDialogElement实例上的close()方法. 不会触发onCancel事件
 * - 提交dialog内的method为"dialog"的<form>, 不会触发onCancel事件
 * - <button commandfor="dialog_id" command="close">, 不会触发onCancel事件. 注:需 Chrome v135+, Safari v26.2+ 支持
 * - <button commandfor="dialog_id" command="request-close">, 会触发onCancel事件. 注:需 Chrome v135+, Safari v26.2+ 支持
 */

/** 使用HTML原生dialog实现Modal框 */
export function Modal(props: ModalProps) {
  const {
    ref,
    id,
    size,
    title,
    withCloseButton = true,
    closeByOutsideClick = false,
    // 注意: Bug: 在onCancel中ev.preventDefault(), 第二次不会生效.
    closeByEsc = false,
    position,
    actions,
    children,
    className,
    onClose,
    isDirty,
    dirtyConfirmText = "数据已发生修改, 关闭会丢失未保存的数据, 你确定要关闭吗?",
    slots,
    ...other
  } = props;

  const _id = useId(id);

  const innerRef = useRef<HTMLDialogElement>(null);
  const mergedRef = useMergedRef(ref, innerRef);

  const requestClose = () => {
    innerRef.current?.requestClose();
  };

  const handleCancel = (ev: React.SyntheticEvent<HTMLDialogElement>) => {
    if (isDirty?.()) {
      showConfirm({
        content: dirtyConfirmText,
        onConfirm: () => innerRef.current?.close(), // 强制关闭
      });
      ev.preventDefault();
    }
  };

  const handleClose = (ev: React.SyntheticEvent<HTMLDialogElement>) => {
    const returnValue = ev.currentTarget.returnValue;
    onClose?.(returnValue);
  };

  // 解决onCancel中ev.preventDefault()第二次按ESC键执行不生效的问题
  const handleKeyDown = (ev: React.KeyboardEvent<HTMLDialogElement>) => {
    if (ev.key === "Escape" && !closeByEsc && ev.currentTarget.open) {
      ev.preventDefault();
      ev.stopPropagation();
    }
  };

  return (
    <dialog
      {...other}
      ref={mergedRef}
      id={_id}
      className={clsx(
        "modal", // "modal"样式使dialog占据了全部视口,因此原生"light dismiss"机制(外部点击关闭)永远不会起效
        {
          "modal-top": position === "top",
          "modal-bottom": position === "bottom",
          "modal-start": position === "start",
          "modal-end": position === "end",
          "modal-middle": position === "middle",
        },
        className,
      )}
      /*
       * 触发onCancel的情况:
         1. 按下ESC键
         2. 调用requestClose()方法
         3. 移动平台的后退键
       * 以下不会触发:
         1. 调用close()方法
         2. 提交dialog内的method为"dialog"的<form>
         3. <button commandfor="dialog_id" command="close">
       */
      onCancel={handleCancel}
      onClose={handleClose}
      onKeyDown={handleKeyDown}
    >
      <div
        className={clsx("modal-box", "p-0", {
          "max-w-dvw w-dvw h-dvh rounded-none": size === "fullScreen",
          "max-w-[95dvw] max-h-[95dvh] w-max": size === "auto",
          "max-w-[95dvw] max-h-[95dvh] w-80": size === "xs",
          "max-w-[95dvw] max-h-[95dvh] w-95": size === "sm",
          "max-w-[95dvw] max-h-[95dvh] w-110": size === "md",
          "max-w-[95dvw] max-h-[95dvh] w-155": size === "lg",
          "max-w-[95dvw] max-h-[95dvh] w-195": size === "xl",
        })}
      >
        <div
          className={clsx("px-6 py-4 bg-base-100 sticky top-0", slots?.title)}
        >
          {withCloseButton && (
            // // Chrome v135+, Safari v26.2+ 支持commandFor和command
            // <button
            //   commandFor={_id}
            //   command="request-close"
            //   className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2 text-base"
            // >
            //   ✕
            // </button>

            // 需兼容低版本浏览器, 暂时替代方案:
            <CloseButton
              type="submit"
              className="absolute right-3"
              onClick={requestClose}
            />
          )}
          {title && <h3 className="font-bold">{title}</h3>}
        </div>

        <div className={clsx("px-8 pb-8", slots?.body)}>{children}</div>

        {actions && (
          <div
            className={clsx(
              "modal-action",
              // "border-t", // 模拟水平分隔线
              "mt-0 bg-base-100 sticky bottom-0 py-4 px-8",
              slots?.action,
            )}
          >
            {actions}
          </div>
        )}
      </div>

      {closeByOutsideClick && (
        <div className="modal-backdrop">
          {/* 此处的button的background-color和color必须为transparent或inherit */}
          <button onClick={requestClose}>close</button>
        </div>
      )}
    </dialog>
  );
}
