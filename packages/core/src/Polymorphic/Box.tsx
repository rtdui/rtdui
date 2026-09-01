export type BoxOwnProps<E extends React.ElementType> = {
  as?: E;
};

export type BoxProps<
  E extends React.ElementType,
  O extends keyof any = "",
> = BoxOwnProps<E> & Omit<React.ComponentProps<E>, keyof BoxOwnProps<E> | O>;

const defaultElement = "div";

export function Box<E extends React.ElementType = typeof defaultElement>(
  props: BoxProps<E>,
) {
  const { ref, as: Component = defaultElement, ...other } = props;
  return <Component ref={ref} {...other} as={undefined} />;
}
