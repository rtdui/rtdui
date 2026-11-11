import { Popover, Button } from "@rtdui/core";

export default function Demo() {
  return (
    <div className="flex-1">
      <Popover placement="bottom-start" withArrow dropdownBgColor="primary">
        <Popover.Target>
          {(ref, events) => (
            <Button ref={ref} {...events}>
              popover
            </Button>
          )}
        </Popover.Target>
        <Popover.Dropdown>
          <div className="w-56 h-30 p-8">dropdown content</div>
        </Popover.Dropdown>
      </Popover>
    </div>
  );
}
Demo.displayName = "PopoverArrowDemo";
