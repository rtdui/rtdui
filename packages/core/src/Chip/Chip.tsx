import { type CSSProperties } from "react";
import clsx from "clsx";
import { ChipGroup } from "./ChipGroup";
import { CloseButton } from "../CloseButton";
import { useChipGroupContext } from "./context";
import { Badge, type BadgeOwnProps } from "../Badge";

export interface ChipProps
  extends BadgeOwnProps, Omit<React.ComponentProps<"div">, "size" | "color"> {
  startIcon?: React.ReactNode;
  deleteIcon?: React.ReactNode;
  label?: React.ReactNode;
  onDelete?: (e?: any) => void;
  disabled?: boolean;
  readOnly?: boolean;
  slots?: {
    label?: string;
    deleteBtn?: string;
  };
}

/** ref属性会转发至内部的button元素 */
export function Chip(props: ChipProps) {
  const {
    ref,
    label,
    color,
    size = "md",
    className,
    startIcon,
    onClick,
    onDelete,
    deleteIcon,
    disabled,
    readOnly,
    slots,
    children,
    ...other
  } = props;

  const ctx = useChipGroupContext();
  const _size = ctx?.size ?? size;
  const _color = ctx?.color ?? color;
  const _disabled = ctx?.disabled ?? disabled;
  const _readOnly = ctx?.readOnly ?? readOnly;

  return (
    <Badge
      ref={ref}
      className={clsx(
        "gap-1",
        {
          "pr-1": !!onDelete && !_disabled && !_readOnly,
          "cursor-pointer": onClick,
        },
        className,
      )}
      onClick={!_disabled ? onClick : undefined}
      icon={startIcon}
      size={_size}
      color={_color}

      {...other}
    >
      <span className={clsx("shrink-0", slots?.label)}>{label}</span>
      {onDelete && !_disabled && !_readOnly && (
        <CloseButton
          tabIndex={-1}
          size="xs"
          onClick={
            !disabled
              ? (e) => {
                  e.stopPropagation();
                  onDelete();
                }
              : undefined
          }
          className="[--size:18px]"
        />
      )}
    </Badge>
  );
}

Chip.Group = ChipGroup;
