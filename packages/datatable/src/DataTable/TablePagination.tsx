import { useState } from "react";
import { Pagination, Select, TextInput } from "@rtdui/core";
import type { Table } from "@tanstack/react-table";
import type { MyFeatures } from "./features/getFeatures";

export function TablePagination(props: { table: Table<MyFeatures, any> }) {
  const { table } = props;
  const [page, setPage] = useState(1);
  return (
    <div className="flex flex-col gap-1 my-4 md:flex-row md:items-center text-sm bg-base-100">
      <div>共 {table.getPrePaginatedRowModel().rows.length} 条</div>
      <div className="divider divider-horizontal mx-0" />
      <Pagination
        size="xs"
        ghost
        count={table.getPageCount()}
        page={page}
        showFirstButton={false}
        showPrevButton={false}
        showNextButton={false}
        showLastButton={false}
        onChange={(page) => {
          setPage(page);
          table.setPageIndex(page - 1);
        }}
      />
      {/* <span className="flex items-center gap-1">
        <div>Page</div>
        <strong>
          {table.getState().pagination.pageIndex + 1} of {table.getPageCount()}
        </strong>
      </span> */}
      <div className="divider divider-horizontal mx-0" />
      <div className="flex items-center gap-1">
        第
        <TextInput
          type="number"
          size="xs"
          min={1}
          max={table.getPageCount()}
          className="w-13"
          defaultValue={table.atoms.pagination.get().pageIndex + 1}
          onChange={(e) => {
            const page = e.target.value ? Number(e.target.value) - 1 : 0;
            setPage(page + 1);
            table.setPageIndex(page);
          }}
        />
        页
      </div>
      <div className="divider divider-horizontal mx-0" />
      <div className="flex items-center gap-1">
        <Select
          value={table.atoms.pagination.get().pageSize.toString()}
          size="xs"
          onChange={(val) => {
            table.setPageSize(Number(val));
          }}
          className="w-15"
          data={["10", "20", "30", "40", "50"]}
        />
        条/页
      </div>
    </div>
  );
}
