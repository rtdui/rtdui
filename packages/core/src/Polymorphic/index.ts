import type { BoxProps } from "./Box";

export * from "./Box";

export type PolymorphicComponentProps<
  E extends React.ElementType,
  P,
  O extends keyof any = "",
> = P & BoxProps<E, O>; // TODO: 需有办法忽略掉E中与P中同名的属性, 否则TS会报类型不兼容的错误

export type PolymorphicComponent<P, D extends React.ElementType = "div"> = <
  E extends React.ElementType = D,
>(
  props: PolymorphicComponentProps<E, P>,
) => React.ReactElement | null;
