import { useId } from "react";
import clsx from "clsx";

export interface AccordionProps {
  /**
   * 项数组
   */
  items: {
    title: React.ReactNode;
    content: React.ReactNode;
    disabled?: boolean;
    [key: string]: any;
  }[];
  /** 展开的图标 */
  expandIcon?: "arrow" | "plus";
  /** 初始展开的项索引 */
  initExpandIndex?: number;
  /**
   * 一次只能展开一项
   * @default true
   */
  onlyOneOpen?: boolean;
  /**
   * 是否将所有项拼合在一起
   * @default false
   */
  join?: boolean;
  className?: string;
  slots?: {
    itemRoot?: string;
    itemTitle?: string;
    itemContent?: string;
  };
}
export function Accordion(props: AccordionProps) {
  const {
    items,
    expandIcon,
    initExpandIndex = 0,
    onlyOneOpen = true,
    join = false,
    className,
    slots,
  } = props;

  const name = useId();

  return (
    <div
      className={clsx(
        "rtdui-accordion",
        {
          "join join-vertical": join,
          "flex flex-col gap-2": !join,
        },
        className,
      )}
    >
      {/*   
        daisyUI support radio inputs or details elements. You can control which item to be open by checking/unchecking the hidden radio input or setting the open attribute on details element.
        All radio inputs or details with the same `name` work together and only one of them can be open at a time. 
        - radio inputs: 将不能用于form内, 否则会意外的作为表单内容提交。
        - details: 收起的内容可以被浏览器搜索到, 缺点是HTML不允许某些元素作为<summary>孩子
      */}
      {items.map((d, index) => (
        <details
          key={index}
          name={onlyOneOpen ? name : undefined}
          open={initExpandIndex === index}
          inert={d.disabled}
          className={clsx(
            "collapse bg-base-100 border border-base-300",
            {
              "collapse-arrow": expandIcon === "arrow",
              "collapse-plus": expandIcon === "plus",
              " text-black/40": d.disabled,
              "join-item": join,
              // "collapse-open": opened, //对于<details>, daisyUI的"collapse-open"和"collapse-close"修饰类无效.
            },
            slots?.itemRoot,
          )}
        >
          <summary className={clsx("collapse-title", slots?.itemTitle)}>
            {d.title}
          </summary>
          <div className={clsx("collapse-content", slots?.itemContent)}>
            {d.content}
          </div>
        </details>
      ))}
    </div>
  );
}
