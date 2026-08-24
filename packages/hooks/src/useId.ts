import { useId as react_useId } from "react";

export function useId(id?: string) {
  if (id) {
    return id;
  }

  return react_useId();
}
