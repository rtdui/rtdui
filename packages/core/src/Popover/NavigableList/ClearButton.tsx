import { CloseButton, type CloseButtonProps } from "../../CloseButton";
import { usePopoverContext } from "../context";

export interface ClearButton extends CloseButtonProps {
  onClear?: () => void;
}

export function ClearButton(props: ClearButton) {
  const { onClear, onClick, ...other } = props;
  const ctx = usePopoverContext();
  return (
    <CloseButton
      {...other}
      size="sm"
      className="text-black/60 [--size:18px]"
      onClick={(ev) => {
        ev.stopPropagation();
        ctx.selectItems([]);
        onClear?.();
        onClick?.(ev);
      }}
    />
  );
}
