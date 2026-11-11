import { useEffect, useState } from "react";
import { DataTable, type ColumnDef, type MyFeatures } from "@rtdui/datatable";
import { makePersonData, type Person } from "../../demoData/makeData";

const columns: ColumnDef<MyFeatures, Person>[] = [
  {
    id: "id",
    header: "ID",
    accessorKey: "id",
    meta: {
      pinToLeft: true,
    },
  },
  {
    id: "fullName",
    header: "姓名",
    accessorKey: "fullName",
    sortFn: "pinyin",
    size: 500,
  },
  {
    id: "gender",
    header: "性别",
    accessorKey: "gender",
    meta: {
      align: "center",
    },
    size: 500,
  },
  {
    id: "age",
    header: "年龄",
    accessorKey: "age",
    size: 180,
    meta: {
      pinToRight: true,
    },
  },
  {
    id: "birthdate",
    header: "出生日期",
    accessorKey: "birthdate",
    size: 400,
  },
  {
    id: "deposit",
    header: "财产",
    accessorKey: "deposit",
    size: 220,
  },
];

export default function Demo() {
  const [data, setData] = useState<Person[]>([]);

  useEffect(() => {
    setData(makePersonData(50));
  }, []);

  return (
    <div className="h-96">
      <DataTable data={data} columns={columns} getRowId={(row) => row.id} />
    </div>
  );
}
Demo.displayName = "DataTableColumnPinDemo";
