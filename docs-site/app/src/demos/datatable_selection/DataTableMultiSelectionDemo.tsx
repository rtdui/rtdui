import { useEffect, useRef, useState } from "react";
import {
  DataTable,
  type DataTableProps,
  type ColumnDef,
  type MyFeatures,
  useCreateAtom,
  useSelector,
  type RowSelectionState,
  type RowActiveState,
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
  enableRowSelection: true,
  enableMultiRowSelection: true,
  enableSubRowSelection: false,
  enableClickRowSelection: false,
  selectAllForAllPages: true,
  enableStickyHeader: true,
  enableAutoRowNumber: false,
  enableExport: true,
};
export default function Demo() {
  const [data, setData] = useState<Person[]>([]);

  useEffect(() => {
    setData(makePersonData(50));
  }, []);

  const ref = useRef<any>(null);

  const rowSelectionAtom = useCreateAtom<RowSelectionState>({});
  const rowSelection = useSelector(rowSelectionAtom);
  const rowActiveAtom = useCreateAtom<RowActiveState>(null);
  const rowActive = useSelector(rowActiveAtom);

  return (
    <div className="flex flex-col gap-4">
      <div className="h-96">
        <DataTable
          ref={ref}
          data={data}
          columns={columns}
          {...tableProps}
          atoms={{
            rowSelection: rowSelectionAtom,
            rowActive: rowActiveAtom,
          }}
          className="[&_tbody_tr.actived_td]:bg-info/10 [&_tbody_tr.actived_th]:bg-info/10"
        />
      </div>
      <output>当前选择: {JSON.stringify(rowSelection, undefined, 2)}</output>
      <output>当前激活行: {rowActive}</output>
    </div>
  );
}
Demo.displayName = "DataTableMultiSelectionDemo";
