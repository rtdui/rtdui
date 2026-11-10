import clsx from "clsx";
import { FieldLayoutContext } from "./context";
import { Grid, type GridProps } from "../Grid";
import { Field } from "./Field";
import { FieldLabel } from "./FieldLabel";
/*
 * 表单字段布局, 有两种grid布局思路:
 * 1. 内外两层Gid布局方式
 *   外层控制字段组数(响应式的分为1,2,3组),内层控制每个字段的label和输入的水平排版
 *   优点: 每组字段间的间距和字段内标签与输入间距可以分别由内外层grid不同的gap控制;
 *   缺点: grid每列的标签长度固定且相同, 这在某列的标签都很短时, 会有大量空白.
 * 2. 单层grid布局方式
 *   grid中每两列作为一个字段, 响应式的分为1,2,3组
 *   核心要点: 每个`<FieldLayout.Field>`的 `display:contents`, 意味着该元素在盒模型上"消失", 但 DOM 结构中依然存在。在grid中会使子元素直接参与到grid布局中, 相当于子元素是grid的item
 *   优点: grid每列的标签长度是自动的, 水平空间利用率最大化;
 *   缺点: 字段间的间距和字段内标签与输入框之间的间距不能通过gap分别控制, 但可以通过`InputBase`的右padding模拟.
 *   注意: grid列模板中对于label列不能使用CSS的minmax, 比如:minmax(0或auto,82px)本意是想限制最大宽度为82px, 最大宽度内自动宽度, 但grid常常会按最大值(82px)设置列宽.
 */

export interface FieldLayoutProps extends React.ComponentProps<"div"> {
  /**
   * 标签与控件之间的布局模式, 取值: "horizontal" | "vertical"
   * @default "vertical"
   */
  mode?: "horizontal" | "vertical";
  /** Specify labals width with px when mode is "horizontal" */
  labelWidth?: number;
  colGap?: GridProps["colGap"];
  rowGap?: GridProps["rowGap"];
}

/**
 * 表单字段布局组件, 使用内外两层grid方式实现, 好处是当一行中部分字段含有描述或错误说明时, 可以解决此行不对齐的问题
 *
 * 组件结构：
 * ```jsx
 * <FieldLayout> // 外层grid
 *   <FieldLayout.Field> // 内层grid
 *     <FieldLayout.Label>这是字段标签</FieldLayout.Label>
 *     <InputBase> // not use lebal prop
 *   </FieldLayout.Field>
 *   //...
 * </FieldLayout>
 * ```
 */
export function FieldLayout(props: FieldLayoutProps) {
  const {
    mode = "vertical",
    labelWidth = 100, // 最大6个汉字或5个汉字+...
    colGap = 6,
    rowGap = 2,
    ...other
  } = props;

  return (
    <FieldLayoutContext value={{ mode, labelWidth }}>
      <Grid mode="container" colGap={colGap} rowGap={rowGap} {...other} />
    </FieldLayoutContext>
  );
}

/** FieldLayout.Field组件是内层grid, 它是字段的标签和输入,以及描述或错误说明的容器组件. */
FieldLayout.Field = Field;
/**
 * FieldLayout.Label组件能正确响应水平模式.
 * 当在水平模式下, FieldLayout.Label是右对齐的.
 */
FieldLayout.Label = FieldLabel;
