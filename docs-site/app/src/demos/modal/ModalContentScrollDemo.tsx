import { useRef } from "react";
import { Button, Modal } from "@rtdui/core";

export default function Demo() {
  const ref = useRef<HTMLDialogElement>(null);

  const content = Array(100)
    .fill(0)
    .map((_, index) => <p key={index}>Modal with scroll</p>);

  const actions = (
    <>
      <Button onClick={() => ref.current?.requestClose()}>关闭</Button>
    </>
  );
  return (
    <>
      <Modal ref={ref} title="Title" actions={actions}>
        {content}
      </Modal>

      <Button color="primary" onClick={() => ref.current?.showModal()}>
        Open modal
      </Button>
    </>
  );
}

Demo.displayName = "ModalContentScrollDemo";
