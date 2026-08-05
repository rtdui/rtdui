import clsx from "clsx";
import { Children, cloneElement, isValidElement } from "react";

export interface JoinGroupProps extends React.ComponentProps<"div"> {}

export function JoinGroup(props: JoinGroupProps) {
  const { className, children, ...other } = props;

  return (
    <div {...other} className={clsx("join", className)}>
      {Children.map(children, (d) =>
        isValidElement(d)
          ? cloneElement<any>(d, {
              className: clsx("join-item", (d as any).props.className),
            })
          : d,
      )}
    </div>
  );
}
