import { useEffect, useState } from "react";
import {
  DataTable,
  type DataTableProps,
  type ColumnDef,
  type MyFeatures,
} from "@rtdui/datatable";
import { makePersonData, type Person } from "../../demoData/makeData";

const columns: ColumnDef<MyFeatures, Person>[] = [
  {
    id: "id",
    header: "ID",
    accessorKey: "id",
  },
  {
    id: "fullName",
    header: "姓名",
    accessorKey: "fullName",
    sortFn: "pinyin",
    size: 220,
    meta: {
      expandable: true,
    },
  },
  {
    id: "age",
    header: "年龄",
    accessorKey: "age",
  },
];
const tableProps: Partial<DataTableProps> = {
  enableVirtualized: false,
  enablePagination: true,
  enableColumnReorder: true,
  enableColumnResizing: true,
  enableSorting: true,
  enableGrouping: false,
  enableFilters: true,
  filterFromLeafRows: false,
  enableHiding: true,
  enableRowSelection: false,
  enableMultiRowSelection: false,
  enableSubRowSelection: false,
  enableClickRowSelection: false,
  selectAllForAllPages: false,
  enableStickyHeader: true,
  enableAutoRowNumber: false,
  enableExport: true,
  getSubRows: (row) => row.subRows,
};
export default function Demo() {
  const [data, setData] = useState<Person[]>([]);

  useEffect(() => {
    setData(makePersonData(50, 3, 2));
  }, []);

  return (
    <div className="h-150">
      <DataTable data={data} columns={columns} {...tableProps} />
    </div>
  );
}
Demo.displayName = "DataTableTreePaginationDemo";
