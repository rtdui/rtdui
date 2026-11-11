import { Button, Checkbox, TextInput, FocusTrap, Popover } from "@rtdui/core";

export default function Demo() {
  return (
    <Popover>
      <Popover.Target>
        {(ref, events) => (
          <Button ref={ref} color="secondary" {...events}>
            Popover
          </Button>
        )}
      </Popover.Target>
      <Popover.Dropdown>
        <FocusTrap>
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
      </Popover.Dropdown>
    </Popover>
  );
}

Demo.displayName = "FocustrapInPopoverDemo";
