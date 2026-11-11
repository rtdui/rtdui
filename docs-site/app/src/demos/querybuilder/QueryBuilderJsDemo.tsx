import { Divider } from "@rtdui/core";
import { QueryBuilder, type Field } from "@rtdui/query-builder";
import { jsonLogic } from "@rtdui/query-builder";
import { useState } from "react";

const fields: Field[] = [
  { name: "name", label: "Name" },
  { name: "age", label: "Age", inputType: "number" },
  {
    name: "sex",
    label: "Sex",
    valueEditorType: "select",
    values: [
      { value: "male", label: "Male" },
      { value: "female", label: "Female" },
    ],
  },
  {
    name: "skin",
    label: "Skin",
    valueEditorType: "multiselect",
    values: [
      { value: "white", label: "White" },
      { value: "black", label: "Black" },
      { value: "yellow", label: "Yellow" },
    ],
  },
];

const data = [
  { name: "a1", sex: "male", age: 23, skin: "black" },
  { name: "a2", sex: "female", age: 45, skin: "white" },
  { name: "a3", sex: "female", age: 19, skin: "white" },
  { name: "a4", sex: "female", age: 37, skin: "yellow" },
  { name: "a5", sex: "male", age: 56, skin: "black" },
  { name: "b1", sex: "male", age: 61, skin: "black" },
];

export default function Demo() {
  const [result, setResult] = useState(data);
  const [query, setQuery] = useState("");

  return (
    <div className="flex flex-col gap-2">
      <QueryBuilder
        fields={fields}
        format="jsonlogic"
        onOk={(jl) => {
          setResult(data.filter((d) => jsonLogic.apply(jl, d)));
          setQuery(jl);
        }}
      />
      <Divider />
      <div className="bg-base-100">
        <pre>
          <output>
            原始数据:{" "}
            {`[
  { name: "a1", sex: "male", age: 23, skin: "black" },
  { name: "a2", sex: "female", age: 45, skin: "white" },
  { name: "a3", sex: "female", age: 19, skin: "white" },
  { name: "a4", sex: "female", age: 37, skin: "yellow" },
  { name: "a5", sex: "male", age: 56, skin: "black" },
  { name: "b1", sex: "male", age: 61, skin: "black" },
]`}
          </output>
        </pre>
        <br />
        <pre>
          <output>查询条件: {JSON.stringify(query)}</output>
        </pre>
        <br />
        <pre>
          <output>过滤后的数据: {JSON.stringify(result, null, 2)}</output>
        </pre>
      </div>
    </div>
  );
}
Demo.displayName = "QueryBuilderJsDemo";
