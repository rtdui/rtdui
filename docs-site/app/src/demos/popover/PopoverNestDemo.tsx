import { Popover, Button, Select } from "@rtdui/core";

export default function Demo() {
  return (
    <div className="flex-1">
      <Popover>
        <Popover.Target>
          {(ref, events) => (
            <Button ref={ref} {...events}>
              popover
            </Button>
          )}
        </Popover.Target>
        <Popover.Dropdown className="px-6 py-4">
          <Select
            label="Select within Popover"
            placeholder="please select"
            data={["React", "Angular", "Svelte", "Vue"]}
          />
        </Popover.Dropdown>
      </Popover>
    </div>
  );
}
Demo.displayName = "PopoverNestDemo";
