import { useRef, useState } from "react";
import { Button, Divider, Modal, Switch } from "@rtdui/core";

export default function Demo() {
  const ref = useRef<HTMLDialogElement>(null);
  const [state, setState] = useState({
    withCloseButton: true,
    closeByOutsideClick: false,
    closeByEsc: false,
  });
  return (
    <div className="flex">
      <div className="flex-1">
        <Modal
          ref={ref}
          title="Title"
          withCloseButton={state.withCloseButton}
          closeByOutsideClick={state.closeByOutsideClick}
          closeByEsc={state.closeByEsc}
        >
          Modal, press escape or click on overlay or click close button to close
        </Modal>

        <Button color="primary" onClick={() => ref.current?.showModal()}>
          Open modal
        </Button>
      </div>
      <Divider direction="horizontal" />
      <div className="flex flex-col gap-6 w-56">
        <Switch
          label="withCloseButton"
          color="secondary"
          checked={state.withCloseButton}
          onChange={(val) =>
            setState((prev) => ({ ...prev, withCloseButton: val }))
          }
        />
        <Switch
          label="closeByOutsideClick"
          color="secondary"
          checked={state.closeByOutsideClick}
          onChange={(val) =>
            setState((prev) => ({ ...prev, closeByOutsideClick: val }))
          }
        />
        <Switch
          label="closeByEsc"
          color="secondary"
          checked={state.closeByEsc}
          onChange={(val) => setState((prev) => ({ ...prev, closeByEsc: val }))}
        />
      </div>
    </div>
  );
}

Demo.displayName = "ModalBasicDemo";
