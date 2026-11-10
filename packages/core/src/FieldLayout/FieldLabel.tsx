import clsx from "clsx";
import { useFieldLayoutContext } from "./context";
import { Tooltip } from "../Tooltip";
import { IconHelp } from "@tabler/icons-react";

interface FieldLabelProps extends React.ComponentProps<"label"> {
  required?: boolean;
  helper?: string;
}
export function FieldLabel(props: FieldLabelProps) {
  const { helper, required, className, style, children, ...other } = props;
  const ctx = useFieldLayoutContext();

  const renderHelper = helper && (
    <Tooltip tip={helper}>
      <IconHelp
        className="flex-none stroke-base-content/40"
        stroke={1.5}
        size={16}
      />
    </Tooltip>
  );

  return (
    <label
      className={clsx("label justify-end gap-0.5", className)}
      style={{ ...style, width: `${ctx.labelWidth}px` }}
      title={children?.toString()}
      {...other}
    >
      {ctx.mode === "horizontal" && renderHelper}
      {/* 最大6个汉字或5个汉字+... */}
      <span className="overflow-hidden text-ellipsis">{children}</span>
      {required ? (
        <span className="text-red-500">*</span>
      ) : (
        <span className="w-1.25"></span>
      )}
      {ctx.mode === "vertical" && renderHelper}
    </label>
  );
}
