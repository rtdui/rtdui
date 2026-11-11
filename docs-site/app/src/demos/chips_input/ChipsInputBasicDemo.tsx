import { ChipsInput, Divider, Switch } from "@rtdui/core";
import { useState } from "react";

export default function Demo() {
  const [state, setState] = useState({
    disabled: false,
    readOnly: false,
    clearable: false,
    allowDuplicates: false,
  });
  return (
    <div className="flex">
      <div className="flex-1">
        <ChipsInput
          defaultValue={["abc", "中国", "xyz"]}
          placeholder="键盘的,或Enter键确认分片"
          allowDuplicates={state.allowDuplicates}
          clearable={state.clearable}
          disabled={state.disabled}
          readOnly={state.readOnly}
        />
      </div>
      <Divider direction="horizontal" />
      <div className="flex flex-col gap-4 bg-base-100 w-56 p-4">
        <Switch
          color="secondary"
          label="allowDuplicates"
          checked={state.allowDuplicates}
          onChange={(val) =>
            setState((prev) => ({ ...prev, allowDuplicates: val }))
          }
        />
        <Switch
          color="secondary"
          label="clearable"
          checked={state.clearable}
          onChange={(val) => setState((prev) => ({ ...prev, clearable: val }))}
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
      </div>
    </div>
  );
}
Demo.displayName = "ChipsInputBasicDemo";
