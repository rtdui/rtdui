import { useState } from "react";
import { DebouncedInput } from "@rtdui/core";

export default function Demo() {
  const [output, setOutput] = useState("");
  return (
    <>
      <DebouncedInput
        onChange={(val) => setOutput(val.toString())}
        placeholder="Search"
      />
      <div>输出: {output}</div>
    </>
  );
}
Demo.displayName = "DebouncedInputBasicDemo";
