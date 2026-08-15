import { IconX } from "@tabler/icons-react";
import { Button, type ButtonProps } from "../Button";
import type { ThemeBaseSize } from "../theme.types";

export interface CloseButtonProps extends ButtonProps {}

const getIconSize = (size?: ThemeBaseSize) => {
  switch (size) {
    case "xs":
      return 16;
    case "sm":
      return 20;
    case "md":
      return 24;
    case "lg":
      return 30;
    case "xl":
      return 34;
    default:
      return size ?? 24;
  }
};

export function CloseButton(props: CloseButtonProps) {
  const { size = "sm", shape = "circle", ghost = true, ...other } = props;

  return (
    <Button size={size} shape={shape} ghost={ghost} {...other}>
      <IconX size={getIconSize(size)} />
    </Button>
  );
}
