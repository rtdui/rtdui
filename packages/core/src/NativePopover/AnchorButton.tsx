import { useEffect, useRef } from "react";
import { useNativePopoverContext } from "./context";
import { Button, type ButtonProps } from "../Button";
import { useMergedRef } from "@rtdui/hooks";

export interface AnchorButtonProps extends ButtonProps {
  hoverOpen?: boolean;
}

export function AnchorButton(props: AnchorButtonProps) {
  const { ref, hoverOpen, onMouseEnter, onClick, style, ...other } = props;

  const innerRef = useRef<HTMLButtonElement>(null);
  const mergedRef = useMergedRef(ref, innerRef);

  const ctx = useNativePopoverContext();
  const { popoverId, anchorName, initShow } = ctx;

  const handleMouseEnter = (ev: React.MouseEvent<HTMLButtonElement>) => {
    if (hoverOpen) innerRef.current?.click();
    onMouseEnter?.(ev);
  };

  useEffect(() => {
    if (initShow) {
      innerRef.current?.click();
    }
  }, [initShow]);

  return (
    <Button
      {...other}
      ref={mergedRef}
      popoverTarget={popoverId}
      onMouseEnter={handleMouseEnter}
      style={{ ...style, anchorName }}
    />
  );
}
