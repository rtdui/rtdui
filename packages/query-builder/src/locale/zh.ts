import {
  defaultTranslations,
  defaultCombinators,
  defaultOperators,
} from "../rtduiQueryBuilder";
import type {
  DefaultCombinator,
  DefaultOperator,
  Field,
  Translations,
} from "../rtduiQueryBuilder";

export const translations = {
  fields: {
    ...defaultTranslations.fields,
    title: "字段列表",
  } as const,
  operators: {
    ...defaultTranslations.operators,
    title: "比较符",
  } as const,
  values: {
    ...defaultTranslations.values,
    title: "多值",
  } as const,
  matchMode: {
    ...defaultTranslations.matchMode,
    title: "匹配模式",
  } as const,
  matchThreshold: {
    ...defaultTranslations.matchThreshold,
    title: "匹配阈值",
  } as const,
  value: {
    ...defaultTranslations.value,
    title: "值",
  } as const,
  removeRule: {
    ...defaultTranslations.removeRule,
    title: "删除条件",
  } as const,
  removeGroup: {
    ...defaultTranslations.removeGroup,
    title: "删除条件组",
  } as const,
  addRule: {
    ...defaultTranslations.addRule,
    label: "+ 条件",
    title: "加条件",
  } as const,
  addGroup: {
    ...defaultTranslations.addGroup,
    label: "+ 条件组",
    title: "加条件组",
  } as const,
  combinators: {
    ...defaultTranslations.combinators,
    title: "组合符",
  } as const,
  notToggle: {
    ...defaultTranslations.notToggle,
    title: "该组取反",
  } as const,
  cloneRule: {
    ...defaultTranslations.cloneRule,
    title: "复制条件",
  } as const,
  cloneRuleGroup: {
    ...defaultTranslations.cloneRuleGroup,
    title: "复制条件组",
  } as const,
  shiftActionUp: {
    ...defaultTranslations.shiftActionUp,
    title: "上移",
  } as const,
  shiftActionDown: {
    ...defaultTranslations.shiftActionDown,
    title: "下移",
  } as const,
  dragHandle: {
    ...defaultTranslations.dragHandle,
    title: "拖拽点",
  } as const,
  lockRule: {
    ...defaultTranslations.lockRule,
    title: "锁定条件",
  } as const,
  lockGroup: {
    ...defaultTranslations.lockGroup,
    title: "锁定条件组",
  } as const,
  lockRuleDisabled: {
    ...defaultTranslations.lockRuleDisabled,
    title: "解锁条件",
  } as const,
  lockGroupDisabled: {
    ...defaultTranslations.lockGroupDisabled,
    title: "解锁条件组",
  } as const,
  muteRule: {
    ...defaultTranslations.muteRule,
    title: "静音条件",
  } as const,
  muteGroup: {
    ...defaultTranslations.muteGroup,
    title: "静音条件组",
  } as const,
  unmuteRule: {
    ...defaultTranslations.unmuteRule,
    title: "取消静音条件",
  } as const,
  unmuteGroup: {
    ...defaultTranslations.unmuteGroup,
    title: "取消静音条件组",
  } as const,
  valueSourceSelector: {
    ...defaultTranslations.valueSourceSelector,
    title: "值源",
  } as const,
} satisfies Partial<Translations>;

/**
 * 比较符的本地化
 */
const operators = [
  { name: "=", value: "=", label: "等于" } as const, // 确保name和value相同,如果不同则value优先.
  { name: "!=", value: "!=", label: "不等于" } as const,
  { name: "<", value: "<", label: "小于" } as const,
  { name: ">", value: ">", label: "大于" } as const,
  { name: "<=", value: "<=", label: "小于等于" } as const,
  { name: ">=", value: ">=", label: "大于等于" } as const,
  { name: "contains", value: "contains", label: "包含" } as const,
  {
    name: "doesNotContain",
    value: "doesNotContain",
    label: "不包含",
  } as const,
  { name: "beginsWith", value: "beginsWith", label: "开始于" } as const,
  { name: "endsWith", value: "endsWith", label: "结束于" } as const,
  {
    name: "doesNotBeginWith",
    value: "doesNotBeginWith",
    label: "不开始于",
  } as const,
  {
    name: "doesNotEndWith",
    value: "doesNotEndWith",
    label: "不结束于",
  } as const,
  { name: "null", value: "null", label: "null值" } as const,
  { name: "notNull", value: "notNull", label: "非null值" } as const,
  { name: "in", value: "in", label: "在列表中" } as const,
  { name: "notIn", value: "notIn", label: "不在列表中" } as const,
  { name: "between", value: "between", label: "介于" } as const,
  { name: "notBetween", value: "notBetween", label: "不介于" } as const,
] satisfies DefaultOperator[];

export const getOperators = (fieldName: string, misc: { fieldData: Field }) => {
  const { fieldData } = misc;

  switch (fieldData.dataType) {
    case "boolean":
      return [
        ...operators.filter((op) => ["=", "null", "notNull"].includes(op.name)),
      ];
    case "number":
    case "date":
    case "time":
    case "datetime":
      return [
        ...operators.filter((op) =>
          [
            "=",
            "!=",
            "<",
            "<=",
            ">",
            ">=",
            "in",
            "notIn",
            "between",
            "notBetween",
            "null",
            "notNull",
          ].includes(op.name),
        ),
      ];
    case "enum":
      return [
        ...operators.filter((op) =>
          ["=", "!=", "in", "notIn", "null", "notNull"].includes(op.name),
        ),
      ];
    case "string":
    default:
      return [
        ...operators.filter((op) =>
          [
            "=",
            "!=",
            "contains",
            "beginsWith",
            "endsWith",
            "doesNotContain",
            "doesNotBeginWith",
            "doesNotEndWith",
            "in",
            "notIn",
            "null",
            "notNull",
          ].includes(op.name),
        ),
      ];
  }
};

/**
 * 组合符的本地化
 */
export const combinators = [
  { name: "and", value: "and", label: "并且" } as const,
  { name: "or", value: "or", label: "或者" } as const,
] satisfies DefaultCombinator[];
