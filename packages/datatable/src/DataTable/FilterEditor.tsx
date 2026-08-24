import {
  AutoComplete,
  CloseButton,
  DebouncedInput,
  getType,
} from "@rtdui/core";
import type { Table, Column } from "@tanstack/react-table";
import { pinyinComparer } from "./utils";
import type { MyFeatures } from "./features/getFeatures";

export interface FilterEditorProps {
  column: Column<MyFeatures, any>;
  table: Table<MyFeatures, any>;
  debouncedWait: number;
}
export function FilterEditor(props: FilterEditorProps) {
  const { column, table, debouncedWait } = props;

  let columnDataType = column.columnDef.meta?.dataType;

  if (!columnDataType) {
    const firstValue = table
      .getPreFilteredRowModel()
      .flatRows.find((d) => d.getValue(column.id) !== null)
      ?.getValue(column.id);

    columnDataType = getType(firstValue) as any;
  }

  const columnFilterValue = column.getFilterValue();

  // // 得到列排序后的唯一值列表
  // const sortedUniqueValues = Array.from(
  //   column.getFacetedUniqueValues().keys(),
  // ).sort((a, b) => {
  //   // js 默认排序规则会将数字会转换为字符串, 然后按字符串进行排序, 因此排序不正确.
  //   switch (columnDataType?.toLocaleLowerCase()) {
  //     case "date":
  //       return a > b ? 1 : a < b ? -1 : 0; // Date对象不能使用等于比较
  //     case "string":
  //       return pinyinComparer(a, b);
  //     default:
  //       return a - b; //
  //   }
  // });

  return columnDataType?.toLocaleLowerCase() === "number" ? (
    <div className="font-normal flex gap-1">
      <DebouncedInput
        className="flex-1"
        size="xs"
        wait={debouncedWait}
        type="number"
        min={Number(column.getFacetedMinMaxValues()?.[0] ?? "")}
        max={Number(column.getFacetedMinMaxValues()?.[1] ?? "")}
        placeholder={`最小 ${
          column.getFacetedMinMaxValues()?.[0]
            ? `(${column.getFacetedMinMaxValues()?.[0]})`
            : ""
        }`}
        defaultValue={(columnFilterValue as [number, number])?.[0] ?? ""}
        onChange={(value) =>
          column.setFilterValue((old: [number, number]) => [value, old?.[1]])
        }
        slots={{
          input: "[--input-padding-left:8px] [--input-padding-right:8px]",
        }}
      />
      -
      <DebouncedInput
        className="flex-1"
        size="xs"
        wait={debouncedWait}
        type="number"
        min={Number(column.getFacetedMinMaxValues()?.[0] ?? "")}
        max={Number(column.getFacetedMinMaxValues()?.[1] ?? "")}
        placeholder={`最大 ${
          column.getFacetedMinMaxValues()?.[1]
            ? `(${column.getFacetedMinMaxValues()?.[1]})`
            : ""
        }`}
        defaultValue={(columnFilterValue as [number, number])?.[1] ?? ""}
        onChange={(value) =>
          column.setFilterValue((old: [number, number]) => [old?.[0], value])
        }
        slots={{
          input: "[--input-padding-left:8px] [--input-padding-right:8px]",
        }}
      />
    </div>
  ) : (
    <div className="font-normal dropdown w-full">
      <div className="relative rounded-md">
        <input
          type="text"
          className="input input-xs my-px"
          placeholder="过滤输入"
          value={(columnFilterValue ?? "") as string}
          onChange={(ev) => column.setFilterValue(ev.target.value)}
        />
        {/* <AutoComplete
          placeholder="可直接输入"
          size="xs"
          data={sortedUniqueValues}
          value={(columnFilterValue ?? "") as string}
          onChange={(value) => column.setFilterValue(value)}
          rightSection={
            column.getFilterValue() ? (
              <CloseButton
                size="xs"
                onClick={() => {
                  column.setFilterValue(null);
                }}
              />
            ) : null
          }
          rightSectionWidth={24}
          rightSectionPointerEvents="auto"
        /> */}
      </div>
    </div>
  );
}
