import type {
  ListData,
  ListItem,
  ListObjectGroupItem,
  ParsedListData,
} from "../types";
import { isGroupList, isStringGroupList, isStringList } from "./isGroupList";

/**
 * 解析为统一的格式:
 * ```ts
 * [
 *   {label:string, value:stirng, disabled?:boolean, group?: string},
 *   //...
 * ]
 * ```
 * 如果是分组数据,则统一为:
 * ```ts
 * [
 *   {group:string, items: [{label:string, value:stirng, disabled?:boolean}]},
 *   //...
 * ]
 * ```
 */
export function parseListData(data?: ListData): ParsedListData {
  if (!data) {
    return [] as ListItem[];
  }

  if (isStringList(data)) {
    return data.map((d) => ({ label: d, value: d })) as ListItem[];
  }

  if (isGroupList(data)) {
    if (isStringGroupList(data)) {
      return data.map((d) => ({
        group: d.group,
        items: d.items.map((dd) => ({ label: dd, value: dd })),
      }));
    }
    return data as ListObjectGroupItem[];
  }

  // 如果value未指定则取label的值
  return data.map((d) => ({ ...d, value: d.value ?? d.label }));
}
