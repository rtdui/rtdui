import { Button, NativePopover } from "@rtdui/core";

export default function Demo() {
  return (
    <NativePopover>
      <NativePopover.Target color="primary" disabled>
        Popover
      </NativePopover.Target>
      <NativePopover.Dropdown>
        <div className="w-72 h-40 p-8">dropdown content</div>
      </NativePopover.Dropdown>
    </NativePopover>
  );
}
Demo.displayName = "PopoverDisabledDemo";
