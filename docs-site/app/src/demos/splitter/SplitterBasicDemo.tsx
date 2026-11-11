import { Divider, FloatingSelect, Slider, Splitter, Switch } from "@rtdui/core";
import { useState } from "react";

const sizes = Array.from({ length: 10 }).map((_, index) => index + 1);

export default function Demo() {
  const [state, setState] = useState({
    orientation: "horizontal" as const,
    withThumb: true,
    resetOnDoubleClick: true,
    pane1IsCollapsible: false,
    lineSize: 2,
  });
  return (
    <div className="flex">
      <div className="flex-1">
        <Splitter
          orientation={state.orientation}
          withThumb={state.withThumb}
          resetOnDoubleClick={state.resetOnDoubleClick}
          lineSize={state.lineSize}
          className="h-40"
        >
          <Splitter.Pane
            defaultSize={50}
            min={20}
            collapsible={state.pane1IsCollapsible}
          >
            <div className="h-full p-4 bg-primary text-primary-content flex justify-center items-center">
              Left initial 50%, min 20%. Collapse while less than min and
              `collapsible` is enabled
            </div>
          </Splitter.Pane>
          <Splitter.Pane defaultSize={50}>
            <div className="h-full p-4 bg-secondary text-secondary-content flex justify-center items-center">
              Right Initial 50%
            </div>
          </Splitter.Pane>
        </Splitter>
      </div>
      <Divider direction="horizontal" />
      <div className="flex flex-col gap-6 bg-base-100 w-56 p-4">
        Orientation
        <FloatingSelect
          disabled={!state.orientation}
          data={["horizontal", "vertical"]}
          value={state.orientation}
          onChange={(val) =>
            setState((prev) => ({ ...prev, orientation: val as any }))
          }
        />
        <Switch
          color="secondary"
          label="withThumb"
          checked={state.withThumb}
          onChange={(val) => setState((prev) => ({ ...prev, withThumb: val }))}
        />
        <Switch
          color="secondary"
          label="resetOnDoubleClick"
          checked={state.resetOnDoubleClick}
          onChange={(val) =>
            setState((prev) => ({ ...prev, resetOnDoubleClick: val }))
          }
        />
        <Switch
          color="secondary"
          label="pane1 is collapsible"
          checked={state.pane1IsCollapsible}
          onChange={(val) =>
            setState((prev) => ({ ...prev, pane1IsCollapsible: val }))
          }
        />
        lineSize:
        <Slider
          min={sizes[0]}
          max={sizes.at(-1)}
          labelAlwaysOn
          label={(v) => v}
          value={state.lineSize}
          onChange={(val) => setState((prev) => ({ ...prev, lineSize: val }))}
        />
      </div>
    </div>
  );
}
Demo.displayName = "SplitterBasicDemo";
