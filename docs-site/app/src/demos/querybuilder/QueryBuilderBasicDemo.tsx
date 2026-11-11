import { QueryBuilder, type Field } from "@rtdui/query-builder";

const fields: Field[] = [
  {
    name: "efg",
    label: "Efg",
    valueEditorType: "multiselect",
    values: [
      { value: "uvw", label: "Uvw" },
      { value: "xyz", label: "Xyz" },
    ],
  },
  { name: "abc", label: "Abc" },
];

export default function Demo() {
  return <QueryBuilder fields={fields} />;
}
Demo.displayName = "QueryBuilderBasicDemo";
