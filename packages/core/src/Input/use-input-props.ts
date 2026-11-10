/** 将属性拆解为WrapperProps和InputProps */
export function useInputProps(props: any) {
  const {
    label,
    description,
    error,
    required,
    className,
    errorProps,
    labelProps,
    descriptionProps,
    id,
    size,
    style,
    inputContainer,
    inputWrapperOrder,
    withAsterisk,
    helper,
    ...others
  } = props;

  const wrapperProps = {
    label,
    description,
    error,
    required,
    className,
    errorProps,
    labelProps,
    descriptionProps,
    id,
    size,
    style,
    inputContainer,
    inputWrapperOrder,
    withAsterisk,
    helper,
  };

  return {
    ...others,
    wrapperProps,
    inputProps: {
      required,
      size,
      error,
      id,
    },
  };
}
