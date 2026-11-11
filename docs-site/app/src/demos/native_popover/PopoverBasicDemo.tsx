import { NativePopover } from "@rtdui/core";
import { IconBell } from "@tabler/icons-react";

export default function Demo() {
  return (
    <div className="flex items-center gap-4">
      <NativePopover>
        <NativePopover.Target color="primary">Popover</NativePopover.Target>
        <NativePopover.Dropdown>
          <div className="w-72 h-40 p-8">dropdown content</div>
        </NativePopover.Dropdown>
      </NativePopover>

      <NativePopover>
        <NativePopover.Target shape="circle" ghost>
          <IconBell />
        </NativePopover.Target>
        <NativePopover.Dropdown>
          <div className="w-72 h-40 p-8">dropdown content</div>
        </NativePopover.Dropdown>
      </NativePopover>
    </div>
  );
}
Demo.displayName = "PopoverBasicDemo";
