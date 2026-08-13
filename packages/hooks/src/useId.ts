import * as React from "react";
import { useEffect, useState } from "react";
import { useModernLayoutEffect } from "./useModernLayoutEffect";

// https://github.com/mui/material-ui/issues/41190#issuecomment-2040873379
const SafeReact = {
  ...React,
};

export function useId(id?: string) {
  if (id) {
    return id;
  }

  return SafeReact.useId ? SafeReact.useId() : useRtduiId();
}

let serverHandoffComplete = false;
let count = 0;
// Ensure the id is unique on React <18
const genId = () => "rtdui_" + Math.random().toString(36).slice(2, 6) + count++;
function useRtduiId() {
  const [id, setId] = useState(() =>
    serverHandoffComplete ? genId() : undefined,
  );
  useModernLayoutEffect(() => {
    if (id == null) {
      setId(genId());
    }
  }, []);
  useEffect(() => {
    serverHandoffComplete = true;
  }, []);
  return id;
}
