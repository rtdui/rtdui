import { NativeSelect } from "@rtdui/core";

export default function Demo() {
  return (
    <NativeSelect multiple multipleMode="listbox">
      <optgroup label="Frontend libraries">
        <option value="react">React</option>
        <option value="angular">Angular</option>
        <option value="vue" disabled>
          Vue
        </option>
      </optgroup>

      <optgroup label="Backend libraries">
        <option value="express">Express</option>
        <option value="koa">Koa</option>
        <option value="django">Django</option>
      </optgroup>
    </NativeSelect>
  );
}

Demo.displayName = "NativeSelectMultipleListboxDemo";
