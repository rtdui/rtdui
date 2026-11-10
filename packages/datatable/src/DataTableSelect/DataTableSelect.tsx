import { useState, useRef, type FocusEvent, useEffect } from "react";
import { useMergedRef, useUncontrolled } from "@rtdui/hooks";
import { Popover, TextInput, type TextInputProps } from "@rtdui/core";
import clsx from "clsx";
import { IconChevronDown } from "@tabler/icons-react";
import { DataTable, type DataTableProps, getRowsByIds } from "../DataTable";
import { useCreateAtom, useSelector } from "@tanstack/react-store";
import { type RowSelectionState } from "@tanstack/react-table";
import { type ExtraTableMeta } from "../DataTable/features/getFeatures";

export interface DataTableSelectProps extends Omit<
  TextInputProps,
  "value" | "defaultValue" | "onChange" | "slots"
> {
  displayField?: string;
  value?: string;
  defaultValue?: string;
  onChange?: (ids: string | string[]) => void;
  slots?: TextInputProps["slots"] & {
    dropdown?: string;
  };
  tableProps: DataTableProps;
}

/** ref属性会转发至内部的input元素 */
export function DataTableSelect(props: DataTableSelectProps) {
  const {
    ref,
    name,
    rightSection,
    defaultValue,
    value,
    onChange,
    onFocus,
    className,
    slots,
    children,
    readOnly,
    displayField,
    tableProps,
    ...other
  } = props;

  const tableRef = useRef<Required<ExtraTableMeta>>(null);

  const right = (
    <>
      {rightSection}
      <IconChevronDown size="1rem" />
    </>
  );
  const [open, setOpen] = useState(false);
  const [_value, setValue] = useUncontrolled({
    defaultValue,
    value,
    finalValue: "",
    onChange,
  });
  const selectedIds = _value
    .toString()
    .split(",")
    .map((d) => d.trim());
  const displayValue = getRowsByIds(
    tableProps.data as any[],
    selectedIds,
    tableProps.getRowId,
    tableProps.getSubRows as any,
  )
    .map((d) => d[displayField!])
    .join(", ");

  const initSelection = {} as RowSelectionState;
  selectedIds.forEach((d) => (initSelection[d] = true));

  const rowSelectionAtom = useCreateAtom<RowSelectionState>(initSelection);
  const rowSelection = useSelector(rowSelectionAtom);

  useEffect(() => {
    if (tableRef.current) {
      const selectedRowIds = tableRef.current.getSelectedRowIds();
      setValue(selectedRowIds.join(","));
      if (!tableProps.enableMultiRowSelection) {
        setOpen(false);
      }
    }
  }, [rowSelection]);

  const handleInputFocus = (e: FocusEvent<HTMLInputElement>) => {
    onFocus?.(e);
    setOpen(true);
  };

  return (
    <Popover withArrow opened={open} onChange={setOpen}>
      <input type="hidden" name={name} value={selectedIds} />
      <Popover.Target>
        {(ref2, events) => (
          <TextInput
            ref={useMergedRef(ref, ref2)}
            readOnly
            size="sm"
            slots={slots}
            rightSection={right}
            value={displayValue}
            className={className}
            {...other}
            {...events}
            onFocus={(ev) => {
              handleInputFocus(ev);
              events.onFocus?.(ev);
            }}
          />
        )}
      </Popover.Target>
      <Popover.Dropdown
        className={clsx("max-h-60 overflow-auto", slots?.dropdown)}
      >
        <DataTable
          ref={tableRef}
          showHeader={false}
          showToolbar={false}
          showBorder={false}
          enableVirtualized={false}
          enablePagination={false}
          enableColumnReorder
          enableColumnResizing
          enableSorting
          enableHiding={false}
          enableRowSelection
          enableSubRowSelection={false}
          enableClickRowSelection={!tableProps.enableMultiRowSelection}
          selectAllForAllPages
          enableStickyHeader
          enableAutoRowNumber={false}
          enableExport={false}
          {...tableProps}
          atoms={{
            rowSelection: rowSelectionAtom,
          }}
          slots={{
            ...tableProps.slots,
            container: "overflow-visible",
          }}
        />
      </Popover.Dropdown>
    </Popover>
  );
}
