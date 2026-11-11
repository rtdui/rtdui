import { useEffect, useState } from "react";
import { DataTable, type ColumnDef, type MyFeatures } from "@rtdui/datatable";
import { makePersonData, type Person } from "../../demoData/makeData";

const columns: ColumnDef<MyFeatures, Person>[] = [
  {
    id: "id",
    header: "ID",
    accessorKey: "id",
    enableColumnFilter: false,
  },
  {
    id: "fullName",
    header: "姓名",
    accessorKey: "fullName",
    sortFn: "pinyin",
    filterFn: "includesString",
    meta: {
      showFilterEditor: true,
    },
  },
  {
    id: "gender",
    header: "性别",
    accessorKey: "gender",
    filterFn: "arrNot",
    meta: {
      align: "center",
      showFilterList: true,
    },
  },
  {
    id: "age",
    header: "年龄",
    accessorKey: "age",
    enableColumnFilter: false,
  },
];

export default function Demo() {
  const [data, setData] = useState<Person[]>([]);

  useEffect(() => {
    setData(makePersonData(50));
  }, []);

  return (
    <div className="h-96">
      <DataTable data={data} columns={columns} enableColumnFilters />
    </div>
  );
}
Demo.displayName = "DataTableFilterEditorDemo";
