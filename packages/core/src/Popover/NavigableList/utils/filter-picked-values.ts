import type { ListItem, ListObjectGroupItem, ParsedListData } from "../types";
import { isObjectGroupList } from "./isGroupList";

interface FilterPickedValuesInput {
  data: ParsedListData;
  value: string[];
}

/** 数组中过滤掉已经选择的值列表, 按value字段过滤 */
export function filterPickedValues({
  data,
  value,
}: FilterPickedValuesInput): [ParsedListData, ListItem[]] {
  const normalizedValue = value.map((d) => d.trim().toLowerCase());

  const isGroupData = isObjectGroupList(data);

  let filtered: ParsedListData;
  if (isGroupData) {
    filtered = data.reduce((acc, item) => {
      acc.push({
        group: item.group,
        items: item.items.filter(
          (d) => normalizedValue.indexOf(d.value!.toLowerCase().trim()) === -1,
        ),
      });

      return acc;
    }, [] as ListObjectGroupItem[]);
  } else {
    filtered = data.reduce((acc, item) => {
      if (normalizedValue.indexOf(item.value!.toLowerCase().trim()) === -1) {
        acc.push(item);
      }

      return acc;
    }, [] as ListItem[]);
  }

  // 展平结果
  const filteredFlated: ListItem[] = isGroupData
    ? filtered.flatMap((d) =>
        d.items.map((dd: ListItem) => ({ ...dd, group: d.group })),
      )
    : filtered;

  // 返回二元组
  return [filtered, filteredFlated];
}
