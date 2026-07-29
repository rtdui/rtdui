import type { ComboboxParsedItem, ComboboxParsedItemGroup } from "../Combobox";

export interface NativeSelectOptionProps {
  data: ComboboxParsedItem;
}

function isGroup(input: ComboboxParsedItem): input is ComboboxParsedItemGroup {
  return "group" in input;
}

export function NativeSelectOption(props: NativeSelectOptionProps) {
  const { data } = props;
  if (isGroup(data)) {
    const items = data.items.map((item) => (
      <NativeSelectOption key={item.value} data={item} />
    ));
    return <optgroup label={data.group}>{items}</optgroup>;
  }

  const { value, label, disabled, ...others } = data;

  return (
    <option key={value} value={value} disabled={disabled}>
      {label}
    </option>
  );
}
