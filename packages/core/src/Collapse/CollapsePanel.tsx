import clsx from "clsx";
import { useDisclosure } from "@rtdui/hooks";
import { IconChevronDown, IconChevronUp } from "@tabler/icons-react";
import { Button } from "../Button";
import { Collapse } from "./Collapse";

export interface CollapsePanelProps extends Omit<
  React.ComponentProps<"div">,
  "title" | "content"
> {
  initExpanded?: boolean;
  title?: React.ReactNode;
  withInnerTrigger?: boolean;
  slots?: {
    title?: string;
    content?: string;
  };
}
export function CollapsePanel(props: CollapsePanelProps) {
  const {
    title,
    initExpanded = true,
    withInnerTrigger,
    slots,
    children,
    ...other
  } = props;
  const [expanded, { toggle }] = useDisclosure(initExpanded);

  return (
    <div className={clsx("border border-base-300 rounded-md bg-base-100")}>
      <div
        className={clsx(
          "flex justify-between items-center py-2 pl-4 pr-1.5",
          slots?.title,
        )}
      >
        {title}
        <Button size="xs" shape="circle" variant="ghost" onClick={toggle}>
          {expanded ? (
            <IconChevronUp size={20} className="stroke-black/50" />
          ) : (
            <IconChevronDown size={20} className="stroke-black/50" />
          )}
        </Button>
      </div>
      <Collapse expanded={expanded}>
        {children}
        {withInnerTrigger && (
          <div
            className="flex gap-1 items-center text-primary text-xs cursor-pointer pl-6 pb-2"
            onClick={toggle}
          >
            <IconChevronUp size={20} />
            收起
          </div>
        )}
      </Collapse>
    </div>
  );
}
