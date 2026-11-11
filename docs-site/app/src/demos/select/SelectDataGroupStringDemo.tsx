import { Select } from "@rtdui/core";

const fruits = [
  { group: "Frontend", items: ["React", "Angular"] },
  { group: "Backend", items: ["Express", "Django"] },
];

export default function Demo() {
  return <Select placeholder="请选择" data={fruits} />;
}
Demo.displayName = "SelectDataGroupStringDemo";
