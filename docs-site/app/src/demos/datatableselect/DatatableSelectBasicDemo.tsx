import {
  DataTableSelect,
  type ColumnDef,
  type MyFeatures,
} from "@rtdui/datatable";
import { IconAt } from "@tabler/icons-react";
import { makePersonData, type Person } from "../../demoData/makeData";
import { useEffect, useState } from "react";

const dataTableColumns: ColumnDef<MyFeatures, Person>[] = [
  {
    id: "fullName",
    header: "姓名",
    accessorKey: "fullName",
    size: 260,
    minSize: 260,
    meta: {
      expandable: true,
    },
  },
];

const getRowId = (row: any) => row.id;

export default function Demo() {
  const [data, setData] = useState<Person[]>([]);
  useEffect(() => {
    setData(makePersonData(20, 3));
  }, []);

  return (
    <DataTableSelect
      defaultValue="1"
      placeholder="--请选择--"
      displayField="fullName"
      leftSection={<IconAt strokeWidth={1} size="1.2rem" />}
      tableProps={{
        columns: dataTableColumns,
        data: data,
        getRowId,
        getSubRows: (row: any) => row.subRows,
      }}
    />
  );
}
Demo.displayName = "DatatableSelectBasicDemo";
