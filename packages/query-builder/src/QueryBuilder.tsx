import { useState } from "react";
import { Button } from "@rtdui/core";
import {
  QueryBuilder as ReactQueryBuilder,
  formatQuery,
  rtduiControlElements,
} from "./rtduiQueryBuilder";
import type {
  QueryBuilderProps as ReactQueryBuilderProps,
  ExportFormat,
  RuleGroupType,
  SQLPreset,
} from "./rtduiQueryBuilder";
import { combinators, getOperators, translations } from "./locale/zh";

export type * from "./rtduiQueryBuilder";
export { default as jsonLogic } from "json-logic-js";

export interface QueryBuilderProps extends ReactQueryBuilderProps<
  any,
  any,
  any,
  any
> {
  /**
   * 输出格式
   * @default "json"
   * - 如果结果将运用于Array.prototype.filter()等js方法中, 推荐使用"jsonlogic"或"jsonata",
   *   "jsonlogic"配合`npm install json-logic-js`使用
   *   "jsonata"配合`npm install jsonata`使用
   */
  format?: ExportFormat;
  /** 当format为"sql"/"parameterized"/"parameterized_named"时以最大限度地兼容特定SQL方言 */
  sqlPreset?: SQLPreset;
  /**
   * 条件中是否可以比较字段(面向DB时有用)
   * @default false
   */
  enableCompareField?: boolean;
  onOk?: (output: string) => void;
}

/**
 *
 * @example for postgresql
 * <QueryBuilder format />
 */
export function QueryBuilder(props: QueryBuilderProps) {
  const {
    format = "json_without_ids",
    sqlPreset,
    enableCompareField = false,
    onOk,
    ...others
  } = props;

  const [query, setQuery] = useState<RuleGroupType>({
    combinator: "and",
    rules: [],
  });

  const confirmClickHandle = () => {
    const output = formatQuery(query, {
      format,
      preset: sqlPreset,
      parseNumbers: true,
    });
    onOk?.(output);
  };
  return (
    <div>
      <ReactQueryBuilder
        {...(others as any)}
        //#region context props can disengage from the context provider component
        controlElements={rtduiControlElements}
        translations={translations}
        controlClassnames={{
          queryBuilder: "bg-base-100",
          ruleGroup: "flex flex-col gap-4 p-4 bg-base-200 rounded-md first:p-2",
          header: "flex items-center gap-4",
          body: "flex flex-col gap-2",
          rule: "flex flex-nowrap items-center gap-4",
        }}
        //#endregion
        query={query}
        onQueryChange={setQuery}
        getOperators={getOperators}
        combinators={combinators}
        idGenerator={() => ""}
        baseField={{
          valueSources: enableCompareField ? ["value", "field"] : ["value"],
        }}
        listsAsArrays
      />
      <div className="mt-2 flex justify-end gap-3">
        <Button size="sm">取消</Button>
        <Button
          size="sm"
          color="primary"
          onClick={confirmClickHandle}
          disabled={query.rules.length === 0}
        >
          确定
        </Button>
      </div>
    </div>
  );
}
