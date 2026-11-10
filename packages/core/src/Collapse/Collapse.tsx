import clsx from "clsx";
import { useCollapse, useMergedRef } from "@rtdui/hooks";

export interface CollapseProps extends React.ComponentProps<"div"> {
  expanded?: boolean;
}
export function Collapse(props: CollapseProps) {
  const {
    ref,
    // name,
    expanded = false,
    style,
    children,
    ...other
  } = props;

  const { state: collapseState, getCollapseProps } = useCollapse({
    expanded,
    transitionDuration: 200,
  });

  const { ref: collapseRef, ...otherCollapseProps } = getCollapseProps({
    style,
  });

  const mergedRef = useMergedRef(ref, collapseRef);

  return (
    <div ref={mergedRef} {...other} {...otherCollapseProps}>
      {children}
    </div>

    // details元素实现Collapse是最简单的无需JS方式, 缺点浏览器限制某些元素作为<summary>孩子
    // <details
    //   name={name}
    //   open={expanded}
    //   className={clsx(
    //     "collapse bg-base-100 border border-base-300",
    //     {
    //       "collapse-arrow": expandIcon === "arrow",
    //       "collapse-plus": expandIcon === "plus",
    //       // "collapse-open": opened, //对于<details>的实现, "collapse-open"和"collapse-close"修饰类无效.
    //     },
    //     className,
    //   )}
    //   {...other}
    // >
    //   <summary className={clsx("collapse-title", slots?.summary)}>
    //     {summary}
    //   </summary>
    //   <div
    //     {...contentProps}
    //     className={clsx(
    //       "collapse-content",
    //       slots?.content,
    //       contentProps?.className,
    //     )}
    //   >
    //     {children}
    //   </div>
    // </details>
  );
}
