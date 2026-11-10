import { createRoot } from "react-dom/client";
import { Modal, type ModalProps } from "./Modal";
import { Button } from "../Button";
import { createRef } from "react";
import { IconAlertTriangle } from "@tabler/icons-react";

interface ShowModalParams extends Omit<
  ModalProps,
  "id" | "children" | "content" | "open"
> {
  content: React.ReactNode;
}

export function showModal(params: ShowModalParams) {
  const { content, onClose, ...other } = params;

  const div = document.createElement("div");
  document.body.appendChild(div);
  const root = createRoot(div);

  const close = (returnValue: string) => {
    root.unmount();
    div.remove();
    onClose?.(returnValue);
  };

  const _id = `rtdui_${Math.random().toString(36).slice(2, 11)}`;

  root.render(
    <Modal id={_id} {...other} onClose={close}>
      {content}
    </Modal>,
  );

  requestAnimationFrame(() => {
    const dialogEl = document.querySelector<HTMLDialogElement>(`#${_id}`);
    dialogEl?.showModal();
  });
}

export function showAlert(params: {
  title?: React.ReactNode;
  content: React.ReactNode;
  onConfirm?: () => void;
}) {
  const { title, content, onConfirm } = params;
  const ref = createRef<HTMLDialogElement>();
  const _title = title ?? (
    <div className="flex items-center gap-1 text-warning">
      <IconAlertTriangle size={18} />
      警告
    </div>
  );
  const actions = (
    <>
      <Button
        onClick={() => {
          ref.current?.close();
          onConfirm?.();
        }}
      >
        确定
      </Button>
    </>
  );

  showModal({
    ref,
    withCloseButton: false,
    title: _title,
    content,
    actions,
  });
}

export function showConfirm(params: {
  title?: React.ReactNode;
  content: React.ReactNode;
  onConfirm?: () => void;
}) {
  const { title, content, onConfirm } = params;
  const ref = createRef<HTMLDialogElement>();
  const _title = title ?? (
    <div className="flex items-center gap-1 text-warning">
      <IconAlertTriangle size={18} />
      需确认
    </div>
  );
  const actions = (
    <>
      <Button
        onClick={() => {
          ref.current?.close();
          onConfirm?.();
        }}
      >
        确定
      </Button>
      <Button onClick={() => ref.current?.close()}>取消</Button>
    </>
  );

  showModal({
    ref,
    withCloseButton: false,
    title: _title,
    content,
    actions,
  });
}

export function showPrompt(params: {
  title?: React.ReactNode;
  content: React.ReactNode;
  onConfirm?: (input: string) => void;
}) {
  const { title, content, onConfirm } = params;
  const ref = createRef<HTMLDialogElement>();
  const _title = title ?? (
    <div className="flex items-center gap-1">
      <IconAlertTriangle size={18} />
      提示
    </div>
  );

  const inputRef = createRef<HTMLInputElement>();
  const _content = (
    <div className="flex flex-col gap-1">
      {content}
      <input ref={inputRef} className="input input-sm" />
    </div>
  );
  const actions = (
    <>
      <Button
        onClick={() => {
          ref.current?.close();
          onConfirm?.(inputRef.current?.value ?? "");
        }}
      >
        确定
      </Button>
      <Button onClick={() => ref.current?.close()}>取消</Button>
    </>
  );

  showModal({
    ref,
    withCloseButton: false,
    title: _title,
    content: _content,
    actions,
  });
}
