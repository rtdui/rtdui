import { Select } from "@rtdui/core";

const fruits = ["React", "Vue", "Angular"];

export default function Demo() {
  return <Select placeholder="请选择" data={fruits} />;
}
Demo.displayName = "SelectDataStringArrayDemo";
