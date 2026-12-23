import type { Table } from "@tanstack/react-table";
import { utils as xlsxUtils, writeFileXLSX } from "xlsx";
import { IconDownload } from "@tabler/icons-react";
import { Button, Popover } from "@rtdui/core";
import type { MyFeatures } from "./features/getFeatures";

export function ExportTable(props: {
  table: Table<MyFeatures, any>;
  tableRef: React.RefObject<HTMLTableElement>;
}) {
  const { table, tableRef } = props;
  const exportXLSX = async () => {
    /* Create worksheet from HTML DOM TABLE */
    const tableEle = tableRef.current!;
    const clonedTableEle = tableEle.cloneNode(true) as HTMLTableElement;
    const dropdownEles = clonedTableEle.querySelectorAll(".dropdown ");
    Array.prototype.forEach.call(dropdownEles, (el, i) => {
      el.innerHTML = "";
    });
    const wb = xlsxUtils.table_to_book(clonedTableEle);

    /* Export to file (start a download) */
    writeFileXLSX(wb, "表格导出.xlsx");
  };

  return (
    <Popover>
      <Popover.Target>
        {(ref, events) => (
          <Button
            ref={ref}
            size="sm"
            variant="ghost"
            shape="circle"
            {...events}
          >
            <IconDownload />
          </Button>
        )}
      </Popover.Target>
      <Popover.Dropdown>
        <ul className="menu p-2">
          <li>
            <a className="w-full" onClick={exportXLSX}>
              导出为Excel
            </a>
          </li>
        </ul>
      </Popover.Dropdown>
    </Popover>
  );
}
