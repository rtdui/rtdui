import { Select } from "@rtdui/core";

const fruits = [
  { value: "react", label: "React" },
  { value: "vue", label: "Vue" },
  { value: "ng", label: "Angular", disabled: true },
];

export default function Demo() {
  return <Select placeholder="请选择" data={fruits} />;
}
Demo.displayName = "SelectDataItemArrayDemo";
