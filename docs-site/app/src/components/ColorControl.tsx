import { ColorPicker, ColorSwatch, Popover, TextInput } from "@rtdui/core";
import { IconCheck, IconPalette } from "@tabler/icons-react";

interface ColorControlProps {
  withThemeColor?: boolean;
  withPicker?: boolean;
  extraColors?: string[];
  value: string;
  onChange: (val: string) => void;
}
export default function ColorControl(props: ColorControlProps) {
  const {
    withThemeColor = true,
    withPicker = true,
    extraColors,
    value,
    onChange,
  } = props;
  return (
    <div className="colors flex flex-wrap gap-0.5">
      {withThemeColor &&
        [
          "primary",
          "secondary",
          "accent",
          "info",
          "warning",
          "error",
          "success",
        ].map((d) => (
          <ColorSwatch
            size="28px"
            radius="sm"
            key={d}
            color={d}
            onClick={() => onChange?.(d)}
          >
            {d === value && <IconCheck size="20" color="white" />}
          </ColorSwatch>
        ))}
      {extraColors?.map((d) => (
        <ColorSwatch
          size="28px"
          radius="sm"
          key={d}
          color={d}
          onClick={() => onChange?.(d)}
        >
          {d === value && (
            <IconCheck size="20" color={d === "default" ? "black" : "white"} />
          )}
        </ColorSwatch>
      ))}
      {withPicker && (
        <Popover>
          <Popover.Target>
            {(ref, events) => (
              <ColorSwatch
                ref={ref}
                withShadow
                size="28px"
                radius="sm"
                color="white"
                title="custom"
                {...events}
              >
                <IconPalette className="stroke-amber-500" />
              </ColorSwatch>
            )}
          </Popover.Target>
          <Popover.Dropdown>
            <div className="flex flex-col gap-2 bg-base-100 p-4 border border-base-300 rounded-sm shadow-sm">
              <ColorPicker
                format="hex"
                value={value}
                onChange={(val) => onChange?.(val)}
              />
              <TextInput value={value} readOnly />
            </div>
          </Popover.Dropdown>
        </Popover>
      )}
    </div>
  );
}
