import {
  Button,
  Checkbox,
  TextInput,
  FocusTrap,
  Divider,
  Switch,
} from "@rtdui/core";
import { useState } from "react";

export default function Demo() {
  const [state, setState] = useState({
    active: true,
  });

  return (
    <div className="flex">
      <div className="flex-1">
        <FocusTrap active={state.active}>
          <form className="flex flex-col gap-4 p-2">
            <div>
              <div className="flex gap-4">
                <TextInput
                  label="First name"
                  placeholder="your first name"
                  required
                  className="flex-1"
                />
                <TextInput
                  label="Last name"
                  placeholder="your last name"
                  required
                  className="flex-1"
                />
              </div>
              <TextInput label="Email" placeholder="your email" required />
              <TextInput label="Password" placeholder="password" required />
              <TextInput
                label="Confirm Password"
                placeholder="confirm password"
                required
              />
              <Checkbox
                color="secondary"
                defaultChecked
                size="sm"
                label="I agree to sell my privacy to this corporation"
              />
              <div className="flex justify-end">
                <Button color="primary" defaultChecked>
                  Submit
                </Button>
              </div>
            </div>
          </form>
        </FocusTrap>
      </div>

      <Divider direction="horizontal" />
      <div className="flex flex-col gap-6 w-56">
        <Switch
          label="active"
          color="secondary"
          checked={state.active}
          onChange={(val) => setState((prev) => ({ ...prev, active: val }))}
        />
      </div>
    </div>
  );
}

Demo.displayName = "FocustrapBasicDemo";
