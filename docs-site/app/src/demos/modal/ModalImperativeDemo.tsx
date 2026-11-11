import {
  Button,
  showAlert,
  showConfirm,
  showModal,
  showPrompt,
} from "@rtdui/core";

export default function Demo() {
  return (
    <div className="flex items-center gap-2">
      <Button
        onClick={() =>
          showModal({
            title: "Title1",
            content: (
              <>
                modal1
                <button
                  className="btn btn-xs ml-2"
                  onClick={() => {
                    showModal({
                      title: "Title2",
                      content: "modal2",
                    });
                  }}
                >
                  show another modal
                </button>
              </>
            ),
          })
        }
      >
        show modal
      </Button>

      <Button
        onClick={() =>
          showAlert({
            content: "this is alert content",
            onConfirm: () => alert("ok click"),
          })
        }
      >
        show alert
      </Button>

      <Button
        onClick={() =>
          showConfirm({
            content: "this is confirm content",
            onConfirm: () => alert("confirm click"),
          })
        }
      >
        show confirm
      </Button>

      <Button
        onClick={() =>
          showPrompt({
            content: "please input your name",
            onConfirm: (val) => alert(`user input prompt is: ${val}`),
          })
        }
      >
        show prompt
      </Button>
    </div>
  );
}

Demo.displayName = "ModalImperativeDemo";
