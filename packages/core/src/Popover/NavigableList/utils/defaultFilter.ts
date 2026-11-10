import type { ListData, ListItem, ParsedListData } from "../types";
import { isObjectGroupList } from "./isGroupList";
import { parseListData } from "./parseListData";
import { reGroup } from "./reGroup";

/** 按列表项的label字段过滤 */
export function defaultFilter(
  data: ParsedListData,
  search: string,
): [ParsedListData, ListItem[]] {
  if (!data || !Array.isArray(data) || data.length === 0) {
    return [[], []] as const;
  }

  const isGroupData = isObjectGroupList(data);
  const flatedData = isGroupData
    ? data.flatMap((d) =>
        d.items.map((dd: ListItem) => ({ ...dd, group: d.group })),
      )
    : data;

  if (!search) {
    return [data, flatedData] as const;
  }

  const flatedFilteredData = flatedData.filter((d) =>
    d.label.trim().toLowerCase().includes(search.trim().toLowerCase()),
  );

  if (isGroupData) {
    // 恢复为组
    const filterData = reGroup(flatedFilteredData);
    return [filterData, flatedFilteredData] as const;
  }
  const filterData = flatedFilteredData;
  return [filterData, flatedFilteredData] as const;
}
