import { useRef } from "react";
import { Button, Modal } from "@rtdui/core";

export default function Demo() {
  const topRef = useRef<HTMLDialogElement>(null);
  const bottomRef = useRef<HTMLDialogElement>(null);
  const startRef = useRef<HTMLDialogElement>(null);
  const endRef = useRef<HTMLDialogElement>(null);
  const middleRef = useRef<HTMLDialogElement>(null);

  return (
    <div className="flex gap-4">
      <Modal ref={topRef} title="Title" position="top" closeByOutsideClick>
        Modal, press escape or click on overlay or click close button to close
      </Modal>
      <Button color="primary" onClick={() => topRef.current?.showModal()}>
        top
      </Button>

      <Modal
        ref={bottomRef}
        title="Title"
        position="bottom"
        closeByOutsideClick
      >
        Modal, press escape or click on overlay or click close button to close
      </Modal>
      <Button color="primary" onClick={() => bottomRef.current?.showModal()}>
        bottom
      </Button>

      <Modal ref={startRef} title="Title" position="start" closeByOutsideClick>
        Modal, press escape or click on overlay or click close button to close
      </Modal>
      <Button color="primary" onClick={() => startRef.current?.showModal()}>
        start
      </Button>

      <Modal ref={endRef} title="Title" position="end" closeByOutsideClick>
        Modal, press escape or click on overlay or click close button to close
      </Modal>
      <Button color="primary" onClick={() => endRef.current?.showModal()}>
        end
      </Button>

      <Modal
        ref={middleRef}
        title="Title"
        position="middle"
        closeByOutsideClick
      >
        Modal, press escape or click on overlay or click close button to close
      </Modal>
      <Button color="primary" onClick={() => middleRef.current?.showModal()}>
        middle(default)
      </Button>
    </div>
  );
}

Demo.displayName = "ModalPositionDemo";
