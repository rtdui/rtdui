import { Popover, Button } from "@rtdui/core";

export default function Demo() {
  return (
    <Popover openByFocus>
      <Popover.Target>
        {(ref, events) => (
          <Button ref={ref} {...events}>
            popover
          </Button>
        )}
      </Popover.Target>
      <Popover.Dropdown>
        <div className="w-72 h-40 p-8">dropdown content</div>
      </Popover.Dropdown>
    </Popover>
  );
}
Demo.displayName = "PopoverOpenOnFocusDemo";
