import { IconX } from "@tabler/icons-react";
import { Button, type ButtonProps } from "../Button";
import { getIconSize } from "../utils/getThemeSize";

export interface CloseButtonProps extends ButtonProps {}

export function CloseButton(props: CloseButtonProps) {
  const { size = "sm", shape = "circle", variant = "ghost", ...other } = props;

  return (
    <Button size={size} shape={shape} variant={variant} {...other}>
      <IconX size={getIconSize(size, 20)} />
    </Button>
  );
}
