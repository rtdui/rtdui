import { JoinGroup, Button, TextInput } from "@rtdui/core";
import { IconSend } from "@tabler/icons-react";
import clsx from "clsx";

export default function Demo() {
  return (
    <JoinGroup>
      {(cssClass) => (
        <>
          <TextInput
            size="sm"
            slots={{
              input: clsx(cssClass),
            }}
          />
          <Button size="sm" shape="square" className={clsx(cssClass)}>
            <IconSend size={18} />
          </Button>
        </>
      )}
    </JoinGroup>
  );
}
Demo.displayName = "JoinGroupInputsDemo";
