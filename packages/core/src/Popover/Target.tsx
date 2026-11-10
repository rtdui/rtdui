import { usePopoverContext } from "./context";

export interface TargetProps {
  children: (
    ref: React.Ref<any>,
    props: Record<string, any>,
  ) => React.ReactNode;
}

export function Target(props: TargetProps) {
  const { children } = props;

  const ctx = usePopoverContext();

  // 在英文输入法下按下空格和回车键将虚拟活跃项作为输入框的值
  const onKeyDown =
    ctx.role === "combobox"
      ? (ev: React.KeyboardEvent<Element>) => {
          if (
            (ev.key === "Enter" || ev.key === " ") &&
            ctx.activeIndex != null &&
            ctx.filteredFlatedData[ctx.activeIndex]
          ) {
            ev.preventDefault(); // 阻止空格滚动页面的默认行为
            const activeItem = ctx.filteredFlatedData[ctx.activeIndex];
            ctx.handleSelect(activeItem);

            if (!ctx.multiple) {
              ctx.setActiveIndex(null);
              ctx.setOpened(false);
            }
          }
          if (ev.key === " " && !ev.nativeEvent.isComposing) {
            ev.preventDefault(); // 阻止空格滚动页面的默认行为
          }
        }
      : undefined;

  // includes event handler props and ARIA attribute props
  const eventProps = ctx.getReferenceProps({
    onKeyDown,
  });

  return children(ctx.refs.setReference, eventProps);
}
