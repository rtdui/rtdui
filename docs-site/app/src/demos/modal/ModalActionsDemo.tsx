import { useRef } from "react";
import { Button, Modal } from "@rtdui/core";

export default function Demo() {
  const ref = useRef<HTMLDialogElement>(null);

  return (
    <>
      <Button color="primary" onClick={() => ref.current?.showModal()}>
        Open modal
      </Button>

      <Modal
        ref={ref}
        title="Title"
        actions={
          <>
            <button
              type="button"
              className="btn"
              onClick={() => alert("ok click")}
            >
              Ok
            </button>
            <button
              type="button"
              className="btn"
              onClick={() => alert("Yes click")}
            >
              Yes
            </button>
          </>
        }
      >
        Modal-light, press escape or click on overlay or click close button to
        close
      </Modal>
    </>
  );
}

Demo.displayName = "ModalActionsDemo";
