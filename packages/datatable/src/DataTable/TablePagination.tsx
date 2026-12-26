import { Pagination, Select, TextInput } from "@rtdui/core";
import type { Table } from "@tanstack/react-table";
import type { MyFeatures } from "./features/getFeatures";
import { useForceUpdate } from "@rtdui/hooks";

export function TablePagination(props: { table: Table<MyFeatures, any> }) {
  const { table } = props;
  const { pageIndex, pageSize } = table.atoms.pagination.get();
  // const [page, setPage] = useState(pageIndex + 1);
  const forceUpdate = useForceUpdate();
  return (
    <div className="flex flex-col gap-1 my-4 md:flex-row md:items-center text-sm bg-base-100">
      <div>共 {table.getRowCount()} 条</div>
      <div className="divider divider-horizontal mx-0" />
      <Pagination
        size="xs"
        ghost
        count={table.getPageCount()}
        page={pageIndex + 1}
        // showFirstButton={false}
        showPrevButton={false}
        showNextButton={false}
        // showLastButton={false}
        onChange={(page) => {
          table.setPageIndex(page - 1);
          forceUpdate();
        }}
      />
      {/* 总页数超过7也才显示跳转页输入, 超过7分页组件会显示... */}
      {table.getPageCount() > 7 && (
        <>
          <div className="divider divider-horizontal mx-0" />
          <div className="flex items-center gap-1">
            第
            <TextInput
              type="number"
              size="xs"
              min={1}
              max={table.getPageCount()}
              className="w-13"
              value={pageIndex + 1}
              onChange={(e) => {
                const page = e.target.value ? Number(e.target.value) : 0;
                table.setPageIndex(page - 1);
                forceUpdate();
              }}
            />
            页 / 共 {table.getPageCount()} 页
          </div>
        </>
      )}
      <div className="divider divider-horizontal mx-0" />
      <div className="flex items-center gap-1">
        <Select
          value={pageSize.toString()}
          size="xs"
          onChange={(val) => {
            table.setPageSize(Number(val));
            forceUpdate();
          }}
          className="w-15"
          data={["10", "20", "30", "40", "50"]}
        />
        条/页
      </div>
    </div>
  );
}
