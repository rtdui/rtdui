import { Button, Modal } from "@rtdui/core";
import { useRef } from "react";

export default function Demo() {
  const ref = useRef<HTMLDialogElement>(null);

  return (
    <>
      <Modal ref={ref} withCloseButton={false} closeByOutsideClick closeByEsc>
        Modal without header, press escape or click on overlay to close
      </Modal>

      <Button color="primary" onClick={() => ref.current?.showModal()}>
        Open modal
      </Button>
    </>
  );
}

Demo.displayName = "ModalNoHeaderDemo";
