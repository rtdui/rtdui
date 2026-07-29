import { InputBase, type InputBaseOwnProps } from "../InputBase";

export interface TextInputProps
  extends
    InputBaseOwnProps,
    Omit<React.ComponentProps<"input">, "size" | "color"> {}

export function TextInput(props: TextInputProps) {
  return <InputBase {...props} as="input" />;
}
