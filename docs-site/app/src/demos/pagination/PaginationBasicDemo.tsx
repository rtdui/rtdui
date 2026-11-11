import { Divider, FloatingSelect, Pagination, Slider } from "@rtdui/core";
import { useState } from "react";

const sizes = ["xs", "sm", "md", "lg", "xl"];
export default function Demo() {
  const [state, setState] = useState({
    shape: "square",
    size: "md",
  });
  return (
    <div className="flex">
      <div className="flex-1">
        <Pagination
          count={10}
          shape={state.shape as any}
          size={state.size as any}
        />
      </div>
      <Divider direction="horizontal" />
      <div className="flex flex-col gap-4 bg-base-100 w-56 p-4">
        Shape:
        <FloatingSelect
          data={["square", "circle"]}
          value={state.shape}
          onChange={(val) => setState((prev) => ({ ...prev, shape: val }))}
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
      </div>
    </div>
  );
}
Demo.displayName = "PaginationBasicDemo";
