import clsx from "clsx";
import { Children, cloneElement, isValidElement } from "react";

export interface JoinGroupProps extends React.ComponentProps<"div"> {
  className?: string;
  /** ReactElements */
  children?: React.ReactNode;
}
export function JoinGroup(props: JoinGroupProps) {
  const { ref, className, children } = props;

  return (
    <div className={clsx("join", className)} ref={ref}>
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
