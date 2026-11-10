import type { ListItem, ListObjectGroupItem } from "../types";

/** 将平面数据还原分组数据结构 */
export function reGroup(result: ListItem[]) {
  const map = {} as any;
  result.forEach((d) => {
    if (!map[d.group]) {
      map[d.group] = {
        label: d.group,
        items: [],
      };
    }
    map[d.group].items.push(d);
  });
  return Object.values(map) as ListObjectGroupItem[];
}
