import { useEffect, useRef, useState } from "react";
import {
  DataTable,
  type DataTableProps,
  type RowActiveState,
  type ColumnDef,
  type MyFeatures,
  useCreateAtom,
  useSelector,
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
  },
  {
    id: "age",
    header: "年龄",
    accessorKey: "age",
  },
];
const tableProps: Partial<DataTableProps> = {
  enableVirtualized: false,
  enablePagination: false,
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
  selectAllForAllPages: true,
  enableStickyHeader: true,
  enableAutoRowNumber: false,
  enableExport: true,
};
export default function Demo() {
  const [data, setData] = useState<Person[]>([]);

  const rowActiveAtom = useCreateAtom<RowActiveState>(null);
  const rowActive = useSelector(rowActiveAtom);

  useEffect(() => {
    setData(makePersonData(50));
  }, []);

  const ref = useRef<any>(null);

  return (
    <div className="flex flex-col gap-4">
      <div className="h-96">
        <DataTable
          ref={ref}
          data={data}
          columns={columns}
          {...tableProps}
          atoms={{
            rowActive: rowActiveAtom,
          }}
          className="[&&&_tbody_tr.actived_td]:bg-info/10 [&&&_tbody_tr.actived_th]:bg-info/10"
        />
      </div>
      <output>当前激活的行id: {rowActive}</output>
    </div>
  );
}
Demo.displayName = "DataTableClickRowSelectionDemo";
