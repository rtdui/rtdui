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
