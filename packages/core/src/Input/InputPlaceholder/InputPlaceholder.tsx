import clsx from "clsx";

export interface InputPlaceholderProps extends React.ComponentProps<"span"> {}

/** 
 * InputPlaceholder组件用于给不支持placeholder特性的元素(如button)附加占位符
 * @example
   <Input component="button" pointer>
     <Input.Placeholder>Placeholder content</Input.Placeholder>
   </Input>
 */
export function InputPlaceholder(props: InputPlaceholderProps) {
  const { className, ...other } = props;

  return (
    <span
      className={clsx("input-placeholder", "opacity-50", className)}
      {...other}
    />
  );
}
