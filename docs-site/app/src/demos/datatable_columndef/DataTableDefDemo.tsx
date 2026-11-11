import { useEffect, useState } from "react";
import {
  DataTable,
  type CellContext,
  type ColumnDef,
  type HeaderContext,
  type MyFeatures,
} from "@rtdui/datatable";
import { makeDatumData, type Datum } from "../../demoData/makeData";

const integerFormatter = new Intl.NumberFormat("zh-Hans-CN");
const decimalFormatter = new Intl.NumberFormat("zh-Hans-CN", {
  minimumFractionDigits: 2,
});
const percentFormatter = new Intl.NumberFormat("zh-Hans-CN", {
  style: "percent",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

const formatNumber = (
  val: number,
  style: "integer" | "decimal" | "percent",
) => {
  switch (style) {
    case "integer":
      return integerFormatter.format(val);
    case "percent":
      return percentFormatter.format(val);
    case "decimal":
    default:
      return decimalFormatter.format(val);
  }
};

const dateFormatter = new Intl.DateTimeFormat("zh-Hans-CN", {
  hour12: false,
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});
const timeFormatter = new Intl.DateTimeFormat("zh-Hans-CN", {
  hour12: false,
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
});
const datetimeFormatter = new Intl.DateTimeFormat("zh-Hans-CN", {
  hour12: false,
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
});
const formatDate = (date: Date, style: "date" | "time" | "datetime") => {
  switch (style) {
    case "date":
      return dateFormatter.format(date).replace(/\//g, "-");
    case "datetime":
      return datetimeFormatter.format(date).replace(/\//g, "-");
    case "time":
      return timeFormatter.format(date);
    default:
      return datetimeFormatter.format(date).replace(/\//g, "-");
  }
};

const DefaultFooterSumCell = (props: HeaderContext<MyFeatures, Datum, any>) => (
  <div className="flex justify-between">
    <span>总计:</span>
    <span>
      {decimalFormatter.format(
        props.table
          .getRowModel()
          .rows.reduce(
            (pre, cur) => pre + (cur.getValue(props.column.id) as number),
            0,
          ),
      )}
    </span>
  </div>
);

const DefaultAggregatedCell = (props: CellContext<MyFeatures, Datum, any>) => (
  <div className="flex justify-between">
    <span>小计:</span>
    {decimalFormatter.format(props.getValue())}
  </div>
);

const columns: ColumnDef<MyFeatures, Datum, any>[] = [
  {
    id: "id",
    header: "ID",
    accessorKey: "id",
    size: 80,
    meta: {
      pinToLeft: true,
    },
  },
  {
    header: "数据类型",
    columns: [
      {
        id: "enum",
        header: (cx) => <span className="text-secondary">枚举</span>,
        accessorKey: "enum",
        meta: {
          align: "center",
          showFilterList: true,
        },
        size: 100,
        minSize: 100,
        filterFn: "equalsString",
      },
      {
        id: "enumFn",
        header: (cx) => <span className="text-secondary">枚举映射</span>,
        accessorFn: (row) => (row.enum === "m" ? "男" : "女"),
        meta: {
          align: "center",
          showFilterList: true,
        },
        size: 100,
        minSize: 100,
        filterFn: "equalsString",
      },
      {
        id: "boolean",
        header: (cx) => <span className="text-secondary">布尔</span>,
        size: 100,
        minSize: 100,
        accessorKey: "boolean",
        meta: {
          align: "center",
          showFilterList: true,
        },
        filterFn: "equalsString",
        // cell: (cx) => cx.column.columnDef.meta?.mapping?.[cx.getValue()],
      },
      {
        id: "booleanFn",
        header: (cx) => <span className="text-secondary">布尔映射</span>,
        size: 100,
        minSize: 100,
        accessorFn: (row) => (row.boolean ? "是" : "否"),
        meta: {
          align: "center",
          showFilterList: true,
        },
        filterFn: "equalsString",
        // cell: (cx) => cx.column.columnDef.meta?.mapping?.[cx.getValue()],
      },
      {
        id: "int",
        header: (cx) => <span className="text-secondary">整数</span>,
        meta: { align: "right" },
        size: 250,
        accessorKey: "int",
        cell: (cx) => formatNumber(cx.getValue() as any, "integer"),
        aggregatedCell: DefaultAggregatedCell,
        footer: DefaultFooterSumCell,
      },
      {
        id: "percent",
        header: (cx) => <span className="text-secondary">数字百分比</span>,
        accessorKey: "percent",
        meta: { align: "right" },
        cell: (cx) => formatNumber(cx.getValue() as any, "percent"),
      },
      {
        id: "float",
        header: (cx) => <span className="text-secondary">数字</span>,
        accessorKey: "float",
        meta: { align: "right" },
        cell: (cx) => formatNumber(cx.getValue() as any, "decimal"),
        aggregatedCell: DefaultAggregatedCell,
      },
      {
        id: "stringNumber",
        header: (cx) => <span className="text-secondary">字符串数字</span>,
        accessorKey: "stringNumber",
        meta: { align: "right" },
      },
      {
        id: "date",
        header: (cx) => (
          <span className="text-secondary">
            Date未映射但通过单元格格式化显示
          </span>
        ),
        accessorKey: "date",
        size: 250,
        cell: (cx) => (
          <div className="text-center">
            {formatDate(cx.getValue() as any, "time")}
          </div>
        ),
      },
      {
        id: "dateFn",
        header: (cx) => (
          <span className="text-secondary">Date映射为字符串日期</span>
        ),
        accessorFn: (row) => dateFormatter.format(row.date).replace(/\//g, "-"),
        size: 200,
        meta: {
          align: "center",
        },
      },
      {
        id: "datetimeFn",
        header: (cx) => (
          <span className="text-secondary">Date映射为字符串日期时间</span>
        ),
        accessorFn: (row) =>
          datetimeFormatter.format(row.date).replace(/\//g, "-"),
        size: 250,
        meta: {
          align: "center",
          pinToRight: true,
        },
      },
    ],
  },
];

export default function Demo() {
  const [data, setData] = useState<Datum[]>([]);

  useEffect(() => {
    setData(makeDatumData(50));
  }, []);

  return (
    <div className="h-96">
      <DataTable data={data} columns={columns} getRowId={(row) => row.id} />
    </div>
  );
}
Demo.displayName = "DataTableDefDemo";
