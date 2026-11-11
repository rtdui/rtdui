import { Divider, FilterSelect, Switch } from "@rtdui/core";
import { useState } from "react";

const data = ["React", "Vue", "Svelte"];

export default function Demo() {
  const [state, setState] = useState({
    disabled: false,
  });
  return (
    <div className="flex">
      <FilterSelect
        name="abc"
        data={data}
        disabled={state.disabled}
        className="flex-1"
      />
      <Divider direction="horizontal" />
      <div className="flex flex-col gap-6 w-56">
        <Switch
          label="Disabled"
          color="secondary"
          checked={state.disabled}
          onChange={(val) => setState((prev) => ({ ...prev, disabled: val }))}
        />
      </div>
    </div>
  );
}
Demo.displayName = "FilterBasicDemo";
