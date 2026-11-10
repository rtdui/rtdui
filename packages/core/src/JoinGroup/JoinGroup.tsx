import clsx from "clsx";

export interface JoinGroupProps extends Omit<
  React.ComponentProps<"div">,
  "children"
> {
  children: (cssClass: string) => React.JSX.Element | React.JSX.Element[];
}

export function JoinGroup(props: JoinGroupProps) {
  const { className, children, ...other } = props;

  return (
    <div className={clsx("join", className)} {...other}>
      {children("join-item")}
    </div>
  );
}
