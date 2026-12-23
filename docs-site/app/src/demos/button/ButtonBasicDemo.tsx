import { useState } from "react";
import { Button, Divider, FloatingSelect, Slider, Switch } from "@rtdui/core";
import ColorControl from "~/src/components/ColorControl";

const sizes = ["xs", "sm", "md", "lg", "xl"];
const shapes = ["default", "square", "circle", "wide", "block"];
const variants = ["default", "link", "ghost", "outline", "dash", "soft"];
export default function Demo() {
  const [state, setState] = useState({
    color: "primary",
    size: "md",
    shape: "default",
    variant: "default",
    loading: false,
    loadingPositon: "left",
    disabled: false,
  });
  return (
    <div className="flex">
      <div className="flex-1">
        <Button
          color={state.color as any}
          size={state.size as any}
          shape={state.shape as any}
          variant={state.variant as any}
          loading={state.loading}
          loadingPosition={state.loadingPositon as any}
          disabled={state.disabled}
        >
          Button
        </Button>
      </div>
      <Divider direction="horizontal" />
      <div className="flex flex-col gap-4 bg-base-100 w-96 p-4">
        Color:
        <ColorControl
          extraColors={["neutral", "default"]}
          withPicker={false}
          value={state.color}
          onChange={(val) => setState((prev) => ({ ...prev, color: val }))}
        />
        Size:
        <Slider
          min={0}
          max={4}
          labelAlwaysOn
          label={(v) => sizes[v]}
          value={sizes.indexOf(state.size)}
          onChange={(val) =>
            setState((prev) => ({ ...prev, size: sizes[val] }))
          }
        />
        <Switch
          color="secondary"
          label="Disabled"
          checked={state.disabled}
          onChange={(val) => setState((prev) => ({ ...prev, disabled: val }))}
        />
        Shape:
        <FloatingSelect
          data={shapes}
          value={state.shape}
          onChange={(val) => setState((prev) => ({ ...prev, shape: val }))}
        />
        Variant:
        <FloatingSelect
          data={variants}
          value={state.variant}
          onChange={(val) => setState((prev) => ({ ...prev, variant: val }))}
        />
        <Switch
          color="secondary"
          label="With loading"
          checked={state.loading}
          onChange={(val) => setState((prev) => ({ ...prev, loading: val }))}
        />
        Loading positon:
        <FloatingSelect
          disabled={!state.loading}
          data={["left", "right"]}
          value={state.loadingPositon}
          onChange={(val) =>
            setState((prev) => ({ ...prev, loadingPositon: val }))
          }
        />
      </div>
    </div>
  );
}
Demo.displayName = "ButtonBasicDemo";
