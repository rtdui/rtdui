import { useId as ReactUseId } from "react";

export function useId(id?: string) {
  if (id) {
    return id;
  }

  return ReactUseId();
}
