import { NativePopover, Button } from "@rtdui/core";
import { useRef } from "react";

export default function Demo() {
  const ref = useRef<HTMLButtonElement>(null);
  return (
    <div className="flex flex-col items-start gap-2 pb-10">
      <Button onClick={() => ref.current?.click()}>Ref方式外部触发</Button>
      <Button
        onClick={() => {
          const el = document.querySelector<HTMLDivElement>(
            "#myPopoverAnchorButton",
          );
          el?.click();
        }}
      >
        DOM方式外部触发
      </Button>

      <NativePopover>
        <NativePopover.Target
          ref={ref}
          id="myPopoverAnchorButton"
          color="primary"
        >
          Popover
        </NativePopover.Target>
        <NativePopover.Dropdown>
          <div className="w-72 h-40 p-8">dropdown content</div>
        </NativePopover.Dropdown>
      </NativePopover>
    </div>
  );
}
Demo.displayName = "PopoverCommandDemo";
