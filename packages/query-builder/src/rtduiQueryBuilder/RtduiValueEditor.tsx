// 基于 https://bgithub.xyz/react-querybuilder/react-querybuilder/blob/main/packages/mantine/src/MantineValueEditor.tsx
import clsx from "clsx";
import {
  type ValueEditorProps,
  getFirstOption,
  standardClassnames,
  useValueEditor,
  type Schema,
  type FullField,
  parseNumber,
} from "react-querybuilder";
import {
  Checkbox,
  NumberInput,
  Radio,
  RadioGroup,
  Switch,
  TextArea,
  TextInput,
} from "@rtdui/core";

export type RtduiValueEditorProps = ValueEditorProps & {
  extraProps?: Record<string, any>;
};

/**
 * 值编辑器组件
 */
export function RtduiValueEditor(props: RtduiValueEditorProps) {
  // type为field中指定的valueEditorType, 可能的值: "text" | "select" | "checkbox" | "radio" | "textarea" | "switch" | "multiselect" | null
  // inputType为field中指定的inputType, 可能值为HTML5 input 元素type特性可接受的值. inputType只应用于valueEditorType为"text"
  const {
    fieldData,
    operator,
    value,
    handleOnChange,
    //#region common
    title,
    className,
    type,
    inputType,
    values = [],
    listsAsArrays,
    parseNumbers,
    separator,
    valueSource: _vs,
    disabled,
    testID,
    selectorComponent: SelectorComponent = props.schema.controls.valueSelector,
    validation: _validation,
    extraProps,
    //#endregion
    ...others
  } = props;

  const { valueAsArray, multiValueHandler, parseNumberMethod } =
    useValueEditor(props);

  if (operator === "null" || operator === "notNull") {
    return null;
  }

  const placeHolderText = fieldData?.placeholder ?? "";
  const inputTypeCoerced = ["in", "notIn"].includes(operator)
    ? "text" // 逗号分隔的各个值
    : (inputType ?? "text");

  if (
    (operator === "between" || operator === "notBetween") &&
    (type === "select" || type === "text")
  ) {
    const editors = ["from", "to"].map((key, i) => {
      if (type === "text") {
        if (inputTypeCoerced === "number") {
          return (
            <NumberInput
              key={key}
              size="xs"
              placeholder={placeHolderText}
              value={valueAsArray[i] ?? ""}
              className={clsx("min-w-28", className)}
              disabled={disabled}
              onChange={(val) => multiValueHandler(val, i)}
            />
          );
        }
        return (
          <TextInput
            key={key}
            size="xs"
            type={inputTypeCoerced}
            placeholder={placeHolderText}
            value={valueAsArray[i] ?? ""}
            className={clsx("min-w-28", className)}
            disabled={disabled}
            onChange={(e) => multiValueHandler(e.target.value, i)}
          />
        );
      }
      return (
        <SelectorComponent
          {...props}
          schema={props.schema as unknown as Schema<FullField, string>}
          key={key}
          className={standardClassnames.valueListItem}
          handleOnChange={(v: any) => multiValueHandler(v, i)}
          disabled={disabled}
          value={valueAsArray[i] ?? getFirstOption(values)}
          options={values}
          listsAsArrays={listsAsArrays}
        />
      );
    });

    return (
      <div
        data-testid={testID}
        className={clsx("flex flex-nowrap gap-2", className)}
        title={title}
      >
        {editors[0]}
        {separator}
        {editors[1]}
      </div>
    );
  }

  switch (type) {
    case "select":
    case "multiselect":
      return (
        <SelectorComponent
          {...props}
          schema={props.schema as unknown as Schema<FullField, string>}
          data-testid={testID}
          className={className}
          title={title}
          handleOnChange={handleOnChange}
          disabled={disabled}
          value={value}
          options={values}
          multiple={type === "multiselect"}
          listsAsArrays={listsAsArrays}
        />
      );

    case "textarea":
      return (
        <TextArea
          data-testid={testID}
          placeholder={placeHolderText}
          value={value}
          title={title}
          className={clsx("min-w-28", className)}
          disabled={disabled}
          onChange={(e) => handleOnChange(e.target.value)}
        />
      );

    case "switch":
      return (
        <Switch
          data-testid={testID}
          size="sm"
          className={className}
          title={title}
          onChange={handleOnChange}
          checked={!!value}
          disabled={disabled}
        />
      );
    case "checkbox":
      return (
        <Checkbox
          data-testid={testID}
          size="sm"
          className={className}
          title={title}
          onChange={handleOnChange}
          checked={!!value}
          disabled={disabled}
        />
      );

    case "radio":
      return (
        <RadioGroup data-testid={testID} className={className} title={title}>
          {values.map((v) => (
            <Radio
              key={v.name}
              label={v.label}
              value={v.name}
              disabled={disabled}
              checked={value === v.name}
              onChange={(e) => handleOnChange(e.target.value)}
            />
          ))}
        </RadioGroup>
      );
  }

  if (inputTypeCoerced === "number") {
    return (
      <NumberInput
        size="xs"
        data-testid={testID}
        placeholder={placeHolderText}
        value={value}
        title={title}
        className={clsx("min-w-28", className)}
        disabled={disabled}
        onChange={(val) =>
          handleOnChange(parseNumber(val, { parseNumbers: parseNumberMethod }))
        }
        {...extraProps}
      />
    );
  }

  return (
    <TextInput
      size="xs"
      data-testid={testID}
      type={inputTypeCoerced}
      placeholder={placeHolderText}
      value={value}
      title={title}
      className={clsx("min-w-28", className)}
      disabled={disabled}
      onChange={(e) => handleOnChange(parseNumber(e.target.value))}
      {...extraProps}
    />
  );
}
