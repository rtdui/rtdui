import clsx from "clsx";
import { DataTableSelect } from "@rtdui/datatable";
import { NativeSelect, Select } from "@rtdui/core";
import {
  useSelectElementChangeHandler,
  useValueSelector,
  type VersatileSelectorProps,
} from "react-querybuilder";
import { optionListToComboboxData } from "./utils";

export type RtduiValueSelectorProps = VersatileSelectorProps;

/**
 * 该组件不仅作为combinatorSelector,fieldSelector,operatorSelector和valueSourceSelector的默认组件,
 * 当`Field#valueEditorType`为 "select"或"multiselect"时, 也作为valueEditor组件的selectorComponent属性值
 */
export function RtduiValueSelector(props: VersatileSelectorProps) {
  const {
    //#region for CombinatorSelector
    rules,
    ruleGroup,
    //#endregion

    //#region for FieldSelector, OperatorSelector, ValueSourceSelector
    rule, // This rule
    //#endregion

    //#region for FieldSelector
    operator, // operator name
    //#endregion

    //#region for OperatorSelector, ValueSourceSelector
    field, // Field name corresponding to this rule
    fieldData, // The entire object from the fields array for the selected field
    //#endregion

    //#region for ValueSelector
    multiple,
    listsAsArrays,
    //#endregion

    //#region common Props
    options,
    value,
    handleOnChange,

    title, // translations.fields.title, e.g. "Fields"
    className, // Built-in class name of automatic attachment
    level, // The level of this rule
    context, // Container for custom props that are passed to all components
    validation, // Validation result of this rule
    disabled, // Whether this rule is disabled/locked
    path, // Path of this rule
    schema, // Query schema
    testID,
    //#endregion
  } = props;

  const { onChange, val } = useValueSelector({
    handleOnChange,
    listsAsArrays,
    multiple,
    value,
  });
  const selectElementChangeHandler = useSelectElementChangeHandler({
    multiple,
    onChange,
  });

  const data: any =
    fieldData?.selectType === "datatable"
      ? options
      : optionListToComboboxData(options);

  const changeHandler = (v: string | string[] | null) => onChange(v ?? "");

  return fieldData?.selectType === "datatable" && testID === "value-editor" ? (
    <DataTableSelect
      title={title}
      disabled={disabled}
      value={val as string}
      onChange={changeHandler}
      className={className}
      slots={{ input: "min-w-32" }}
      data-testid={testID}
      displayField="name"
      tableProps={{
        columns: [{ accessorKey: "name" }],
        data,
        enableFilters: true,
        enableMultiRowSelection: multiple,
      }}
    />
  ) : multiple ? (
    <Select
      size="xs"
      value={val as string[]}
      data={data}
      onChange={changeHandler}
      data-testid={testID}
      title={title}
      className={clsx("min-w-28", className)}
      multiple={multiple || operator === "in" || operator === "notIn"}
      disabled={disabled}
    />
  ) : (
    <NativeSelect
      size="xs"
      data={data}
      value={val as string}
      onChange={selectElementChangeHandler}
      title={title}
      className={clsx("w-fit min-w-20", className)}
      disabled={disabled}
      data-testid={testID}
    />
  );
}
