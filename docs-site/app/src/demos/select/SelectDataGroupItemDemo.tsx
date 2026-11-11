import { Select } from "@rtdui/core";

const fruits = [
  {
    group: "Frontend",
    items: [
      { value: "react", label: "React" },
      { value: "ng", label: "Angular", disabled: true },
    ],
  },
  {
    group: "Backend",
    items: [
      { value: "express", label: "Express" },
      { value: "django", label: "Django" },
    ],
  },
];

export default function Demo() {
  return <Select placeholder="请选择" data={fruits} />;
}
Demo.displayName = "SelectDataGroupItemDemo";
