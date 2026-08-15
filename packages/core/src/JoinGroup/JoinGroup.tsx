import clsx from "clsx";
import { Children, cloneElement } from "react";
import { isReactElement } from "../utils";

export interface JoinGroupProps extends Omit<
  React.ComponentProps<"div">,
  "children"
> {
  children: React.JSX.Element | React.JSX.Element[];
}

export function JoinGroup(props: JoinGroupProps) {
  const { className, children, ...other } = props;

  return (
    <div {...other} className={clsx("join", className)}>
      {Children.map(children, (d) =>
        isReactElement(d)
          ? cloneElement<any>(d, {
              className: clsx("join-item", (d as any).props.className),
            })
          : d,
      )}
    </div>
  );
}
