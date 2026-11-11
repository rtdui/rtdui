import { Button, Checkbox, Modal, TextInput, FocusTrap } from "@rtdui/core";
import { useRef, useState } from "react";
import { matchesField, useForm } from "@mantine/form";

export default function Demo() {
  const [fullScreen, setFullScreen] = useState(false);
  const ref = useRef<HTMLDialogElement>(null);

  const form = useForm({
    // mode: "uncontrolled",
    initialValues: {
      firstName: "",
      lastName: "",
      email: "",
      password: "",
      confirmPassword: "",
      agreePrivacy: "",
    },

    validate: {
      confirmPassword: matchesField("password", "Passwords are not the same"),
    },
  });

  const handleSubmit = (values: typeof form.values) => {};

  return (
    <>
      <Modal
        ref={ref}
        title="在任意字段输入内容后点击关闭按钮看看效果"
        size={fullScreen ? "fullScreen" : undefined}
        isDirty={form.isDirty}
        onClose={() => form.reset()}
      >
        <FocusTrap>
          <form
            className="flex flex-col gap-4 p-2"
            onSubmit={form.onSubmit(handleSubmit)}
          >
            <div className="flex gap-4">
              <TextInput
                {...form.getInputProps("firstName")}
                label="First name"
                placeholder="your first name"
                required
                className="flex-1"
              />
              <TextInput
                {...form.getInputProps("lastName")}
                label="Last name"
                placeholder="your last name"
                required
                className="flex-1"
              />
            </div>
            <TextInput
              {...form.getInputProps("email")}
              label="Email"
              placeholder="your email"
              required
            />
            <TextInput
              {...form.getInputProps("password")}
              type="password"
              label="Password"
              placeholder="password"
              required
            />
            <TextInput
              {...form.getInputProps("confirmPassword")}
              type="password"
              label="Confirm Password"
              placeholder="confirm password"
              required
            />
            <Checkbox
              {...form.getInputProps("confirmPassword", { type: "checkbox" })}
              color="secondary"
              size="sm"
              label="I agree to sell my privacy to this corporation"
            />
            <div className="flex justify-end">
              <Button color="primary" type="submit">
                Submit
              </Button>
            </div>
          </form>
        </FocusTrap>
      </Modal>

      <div className="flex gap-4">
        <Button
          color="primary"
          onClick={(e) => {
            setFullScreen(false);
            ref.current?.showModal();
          }}
        >
          edit form in modal
        </Button>
        <Button
          color="primary"
          onClick={(e) => {
            setFullScreen(true);
            ref.current?.showModal();
          }}
        >
          edit form in fullscreen modal
        </Button>
      </div>
    </>
  );
}

Demo.displayName = "ModalDirtyCheckDemo";
