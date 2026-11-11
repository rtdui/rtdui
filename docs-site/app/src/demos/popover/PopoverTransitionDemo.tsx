import { Popover, Button } from "@rtdui/core";

export default function Demo() {
  return (
    <div className="flex gap-8 items-center">
      <Popover
        withArrow
        transitionProps={{ transition: "slide-up" }}
        dropdownBgColor="primary"
      >
        <Popover.Target>
          {(ref, events) => (
            <Button ref={ref} {...events}>
              popover
            </Button>
          )}
        </Popover.Target>
        <Popover.Dropdown>
          <div className="w-40 h-20 p-8">slide-up</div>
        </Popover.Dropdown>
      </Popover>

      <Popover
        withArrow
        transitionProps={{ transition: "scale" }}
        dropdownBgColor="primary"
      >
        <Popover.Target>
          {(ref, events) => (
            <Button ref={ref} {...events}>
              popover
            </Button>
          )}
        </Popover.Target>
        <Popover.Dropdown>
          <div className="w-40 h-20 p-8">scale</div>
        </Popover.Dropdown>
      </Popover>
    </div>
  );
}
Demo.displayName = "PopoverTransitionDemo";
