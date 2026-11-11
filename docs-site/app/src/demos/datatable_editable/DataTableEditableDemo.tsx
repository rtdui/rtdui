import { useEffect, useRef, useState } from "react";
import {
  DataTable,
  type ColumnDef,
  type CellContext,
  type MyFeatures,
  type ExtraTableMeta,
} from "@rtdui/datatable";
import { CloseButton, NumberInput, TextInput } from "@rtdui/core";
import clsx from "clsx";
import {
  makePersonData,
  newEmptyPerson,
  type Person,
} from "../../demoData/makeData";

const getRowId = (row: Person) => row.id!;

function FullNameEditableInputCell(props: CellContext<MyFeatures, any, any>) {
  const { table, getValue } = props;
  const initialValue = getValue();
  // We need to keep and update the state of the cell normally
  const [value, setValue] = useState(initialValue);

  // If the initialValue is changed external, sync it up with our state
  useEffect(() => {
    setValue(initialValue);
  }, [initialValue]);

  const onBlur = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.currentTarget.value;
    table.options.meta?.changeRow?.({
      ...props,
      value: newValue,
    });
  };

  return (
    <TextInput
      variant="ghost"
      value={value}
      onChange={(e) => setValue(e.currentTarget.value)}
      onClick={(ev) => ev.stopPropagation()}
      onBlur={onBlur}
    />
  );
}

function AgeEditableInputWithValidateCell(
  props: CellContext<MyFeatures, any, any>,
) {
  const { table, getValue } = props;
  const initialValue = getValue();
  // We need to keep and update the state of the cell normally
  const [value, setValue] = useState(initialValue);

  // When the input is blurred, we'll call our table meta's updateData function
  const onBlur = (ev: React.FocusEvent<HTMLInputElement>) => {
    const newValue = ev.target.value;
    // 如果验证通过则加入变更集,否则加入错误集
    table.options.meta?.changeRow?.({
      ...props,
      value: newValue,
    });
  };

  // If the initialValue is changed external, sync it up with our state
  useEffect(() => {
    setValue(initialValue);
  }, [initialValue]);

  return (
    <NumberInput
      variant="ghost"
      allowNegative={false}
      allowDecimal={false}
      value={value}
      onChange={setValue}
      onBlur={onBlur}
      onClick={(ev) => ev.stopPropagation()}
    />
  );
}

function GenderEditableSelectCell(props: CellContext<MyFeatures, any, any>) {
  const { table, getValue } = props;
  const initialValue = getValue();
  // We need to keep and update the state of the cell normally
  const [value, setValue] = useState(initialValue);

  const onChange = (ev: React.ChangeEvent<HTMLSelectElement>) => {
    const newValue = ev.target.value;
    setValue(newValue);
    table.options.meta?.changeRow?.({
      ...props,
      value: newValue,
    });
  };

  // If the initialValue is changed external, sync it up with our state
  useEffect(() => {
    setValue(initialValue);
  }, [initialValue]);

  return (
    <select
      className="select select-ghost select-xs w-full"
      value={value}
      onChange={onChange}
      onClick={(ev) => ev.stopPropagation()}
    >
      <option value={""}>请选择</option>
      <option value={"男"}>男</option>
      <option value={"女"}>女</option>
    </select>
  );
}

const columns: ColumnDef<MyFeatures, Person, any>[] = [
  {
    id: "id",
    header: "ID",
    accessorKey: "id",
    enableColumnFilter: false,
    minSize: 80,
    size: 80,
  },
  {
    header: "个人信息",
    columns: [
      {
        id: "fullName",
        header: "姓名",
        accessorKey: "fullName",
        sortFn: "pinyin",
        cell: FullNameEditableInputCell,
      },
      {
        id: "age",
        header: "年龄",
        size: 230,
        accessorKey: "age",
        cell: AgeEditableInputWithValidateCell,
        aggregationFn: "mean",
        aggregatedCell: ({ getValue }) => (
          <div className="flex justify-between">
            <span>平均:</span>
            <span>{Math.round((getValue() as any) * 100) / 100}</span>
          </div>
        ),
      },
      {
        id: "gender",
        header: "性别",
        size: 120,
        minSize: 120,
        accessorKey: "gender",
        meta: {
          showFilterList: true,
        },
        filterFn: "equalsString",
        cell: GenderEditableSelectCell,
        aggregatedCell: "",
      },
    ],
  },
];

const defaultProps = {
  getRowId,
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
  selectAllForAllPages: false,
  enableStickyHeader: true,
  enableAutoRowNumber: false,
  enableExport: true,
};

let newId = 0;

export default function Demo() {
  const [data, setData] = useState<Person[]>([]);

  useEffect(() => {
    setData(makePersonData(10));
  }, []);

  const ref = useRef<ExtraTableMeta>(null!);
  const handleNewRowClick = () => {
    // ref.current.addRow?.(newEmptyPerson((--newId).toString()));
    ref.current
      .getTable?.()
      .options.meta?.addRow?.(newEmptyPerson((--newId).toString()));
  };
  const handleDeleteRowClick = () => {
    // ref.current.deleteRow?.();
    ref.current.getTable?.().options.meta?.deleteRow?.();
  };
  const handleSaveClick = () => {
    try {
      // const changes = ref.current.getChanges?.();
      const changes = ref.current.getTable?.().options.meta?.getChanges?.();
      outputRef.current!.innerHTML = JSON.stringify(changes, undefined, 2);
    } catch (ex: any) {
      setError(ex.message);
    }
  };

  const [error, setError] = useState("");

  const outputRef = useRef<HTMLPreElement>(null);

  return (
    <div className="flex-1 overflow-hidden flex flex-col">
      <div className="flex items-center gap-2 mb-4">
        <button className="btn btn-primary btn-sm" onClick={handleNewRowClick}>
          新增
        </button>
        <button
          className="btn btn-warning btn-sm"
          onClick={handleDeleteRowClick}
        >
          删除
        </button>
        <button className="btn btn-info btn-sm" onClick={handleSaveClick}>
          保存
        </button>
        保存的数据结构查看底部的输出
      </div>
      <ul className="text-xs">
        <li>名字,年龄和性别列允许编辑: </li>
        <li>名字列使用TextInput作为编辑器;</li>
        <li>
          年龄列使用NumberInput作为编辑器,同时启用了自定义输入验证: 不能大于200;
        </li>
        <li>性别列使用下拉选择作为编辑器。</li>
      </ul>

      <DataTable
        ref={ref}
        data={data}
        columns={columns}
        {...defaultProps}
        validate={{
          fullName: (val, row, data) => {
            if (val === "") {
              return "姓名必须";
            }
          },
          age: (val, row, data) => {
            // 验证
            if (val === "") {
              return "年龄必须";
            }
            if (Number(val) > 200) {
              return "值不能大于200";
            }
          },
        }}
      />

      <output className="mt-4 flex flex-col gap-4">
        output:
        <pre ref={outputRef} className="bg-base-100" />
      </output>

      <div className={clsx("toast z-10", { hidden: !error })}>
        <div className="alert alert-error">
          <div className="flex items-center gap-4">
            <span>{error}</span>
            <CloseButton onClick={() => setError("")} />
          </div>
        </div>
      </div>
    </div>
  );
}

Demo.displayName = "DataTableEditableDemo";
