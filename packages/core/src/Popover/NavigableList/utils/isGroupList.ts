import type {
  ListData,
  ListGroupItem,
  ListItem,
  ListObjectGroupItem,
  ListStringGroupItem,
} from "../types";

export function isStringList(data: ListData): data is string[] {
  if (data.some((d) => typeof d === "string")) {
    return true;
  }
  return false;
}
export function isItemList(data: ListData): data is ListItem[] {
  if (!isStringList(data) && !isGroupList(data)) {
    return true;
  }
  return false;
}

export function isGroupList(data: ListData): data is ListGroupItem[] {
  if (!isStringList(data) && data.some((d) => d.group && d.items)) {
    return true;
  }
  return false;
}

export function isObjectGroupList(
  data: ListData,
): data is ListObjectGroupItem[] {
  if (isGroupList(data) && !isStringList(data[0].items)) {
    return true;
  }
  return false;
}

export function isStringGroupList(
  data: ListData,
): data is ListStringGroupItem[] {
  if (isGroupList(data) && isStringList(data[0].items)) {
    return true;
  }
  return false;
}

export function isGroupItem(
  item: string | ListGroupItem | ListItem,
): item is ListGroupItem {
  if (typeof item === "string") {
    return false;
  }
  if (item.items) {
    return true;
  }
  return false;
}

export function isObjectGroupItem(
  item: string | ListGroupItem | ListItem,
): item is ListObjectGroupItem {
  if (typeof item === "string") {
    return false;
  }
  if (item.items && !isStringList(item.items)) {
    return true;
  }
  return false;
}
