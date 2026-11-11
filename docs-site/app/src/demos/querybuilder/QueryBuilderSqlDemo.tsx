import { Divider, NativeSelect } from "@rtdui/core";
import { QueryBuilder, type Field, type SQLPreset } from "@rtdui/query-builder";
import { useState } from "react";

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
  const [state, setState] = useState({
    sql: "postgresql" as SQLPreset,
  });

  const [output, setOutput] = useState("");

  return (
    <div>
      <div className="flex">
        <div className="flex-1">
          <QueryBuilder
            fields={fields}
            format="sql"
            sqlPreset={state.sql}
            onOk={setOutput}
          />
        </div>
        <Divider direction="horizontal" />
        <div className="flex flex-col gap-4 bg-base-100 w-56 p-4">
          SQL dialects:
          <NativeSelect
            data={["ansi", "sqlite", "postgresql", "mysql", "mssql", "oracle"]}
            value={state.sql}
            onChange={(ev) => {
              setOutput("");
              setState((prev) => ({
                ...prev,
                sql: ev.target.value as SQLPreset,
              }));
            }}
          />
        </div>
      </div>
      <output>
        {state.sql}: {output}
      </output>
    </div>
  );
}
Demo.displayName = "QueryBuilderSqlDemo";
