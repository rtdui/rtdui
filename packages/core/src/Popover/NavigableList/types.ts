export interface ListItem {
  label: string;
  value?: string;
  disabled?: boolean;
  [x: string]: any;
}

export interface ListStringGroupItem {
  group: string;
  items: string[];
}

export interface ListObjectGroupItem {
  group: string;
  items: ListItem[];
}

export interface ListGroupItem {
  group: string;
  items: string[] | ListItem[];
}

export type ListData = string[] | ListItem[] | ListGroupItem[];

export type ParsedListData = ListItem[] | ListObjectGroupItem[];
