import { Button, Modal, type ModalProps } from "@rtdui/core";
import { useRef, useState } from "react";

export default function Demo() {
  const ref = useRef<HTMLDialogElement>(null);

  const [size, setSize] = useState<ModalProps["size"]>("auto");

  return (
    <div className="flex gap-4">
      <Modal ref={ref} size={size} title="Title" closeByEsc closeByOutsideClick>
        Modal, press escape or click on overlay or click close button to close
      </Modal>

      <Button
        color="primary"
        onClick={() => {
          setSize("xs");
          ref.current?.showModal();
        }}
      >
        xs
      </Button>
      <Button
        color="primary"
        onClick={() => {
          setSize("sm");
          ref.current?.showModal();
        }}
      >
        sm
      </Button>
      <Button
        color="primary"
        onClick={() => {
          setSize("md");
          ref.current?.showModal();
        }}
      >
        md
      </Button>
      <Button
        color="primary"
        onClick={() => {
          setSize("lg");
          ref.current?.showModal();
        }}
      >
        lg
      </Button>
      <Button
        color="primary"
        onClick={() => {
          setSize("xl");
          ref.current?.showModal();
        }}
      >
        xl
      </Button>

      <Button
        color="primary"
        onClick={() => {
          setSize("auto");
          ref.current?.showModal();
        }}
      >
        auto
      </Button>

      <Button
        color="primary"
        onClick={() => {
          setSize("fullScreen");
          ref.current?.showModal();
        }}
      >
        fullScreen
      </Button>
    </div>
  );
}

Demo.displayName = "ModalSizeDemo";
