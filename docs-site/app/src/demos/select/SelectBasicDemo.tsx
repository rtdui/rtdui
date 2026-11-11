import {
  Divider,
  Select,
  Slider,
  Switch,
  type ThemeBaseSize,
  type ThemeSemanticColor,
} from "@rtdui/core";
import { useState } from "react";
import ColorControl from "~/src/components/ColorControl";
import { makeFoodData } from "~/src/demoData/makeData";

const fruits = makeFoodData(50, "meat");
const sizes = ["xs", "sm", "md", "lg", "xl"];

export default function Demo() {
  const [state, setState] = useState({
    color: "primary" as ThemeSemanticColor,
    size: "md" as ThemeBaseSize,
    disabled: false,
    readOnly: false,
    allowDeselect: false,
    searchable: false,
    clearable: false,
    multiple: false,
    hidePickedOptions: false,
  });
  return (
    <div className="flex">
      <div className="flex-1">
        <Select
          placeholder="请选择"
          multiple={state.multiple}
          hidePickedOptions={state.hidePickedOptions}
          size={state.size}
          color={state.color}
          allowDeselect={state.allowDeselect}
          searchable={state.searchable}
          clearable={state.clearable}
          disabled={state.disabled}
          readOnly={state.readOnly}
          data={fruits}
        />
      </div>
      <Divider direction="horizontal" />
      <div className="flex flex-col gap-4 bg-base-100 w-56 p-4">
        <Switch
          color="secondary"
          label="multiple"
          checked={state.multiple}
          onChange={(val) => setState((prev) => ({ ...prev, multiple: val }))}
        />
        <Switch
          color="secondary"
          disabled={!state.multiple}
          label="hidePickedOptions"
          checked={state.hidePickedOptions}
          onChange={(val) =>
            setState((prev) => ({ ...prev, hidePickedOptions: val }))
          }
        />
        Color:
        <ColorControl
          extraColors={["neutral", "default"]}
          withPicker={false}
          value={state.color}
          onChange={(val) =>
            setState((prev) => ({ ...prev, color: val as ThemeSemanticColor }))
          }
        />
        Size:
        <Slider
          min={0}
          max={4}
          labelAlwaysOn
          label={(v) => sizes[v]}
          value={sizes.indexOf(state.size)}
          onChange={(val) =>
            setState((prev) => ({ ...prev, size: sizes[val] as ThemeBaseSize }))
          }
        />
        <Switch
          color="secondary"
          label="disabled"
          checked={state.disabled}
          onChange={(val) => setState((prev) => ({ ...prev, disabled: val }))}
        />
        <Switch
          color="secondary"
          label="readOnly"
          checked={state.readOnly}
          onChange={(val) => setState((prev) => ({ ...prev, readOnly: val }))}
        />
        <Switch
          color="secondary"
          label="allowDeselect"
          checked={state.allowDeselect}
          onChange={(val) =>
            setState((prev) => ({ ...prev, allowDeselect: val }))
          }
        />
        <Switch
          color="secondary"
          label="searchable"
          checked={state.searchable}
          onChange={(val) => setState((prev) => ({ ...prev, searchable: val }))}
        />
        <Switch
          color="secondary"
          label="clearable"
          checked={state.clearable}
          onChange={(val) => setState((prev) => ({ ...prev, clearable: val }))}
        />
      </div>
    </div>
  );
}
Demo.displayName = "SelectBasicDemo";
