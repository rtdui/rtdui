import { Switch } from "@rtdui/core";
import { type NotToggleProps } from "react-querybuilder";

export function RtduiNotToggle(props: NotToggleProps) {
  const {
    className,
    handleOnChange,
    label,
    checked,
    title,
    disabled,
    testID,
    path: _path,
    level: _level,
    context: _context,
    validation: _validation,
    schema: _schema,
    ruleGroup: _ruleGroup,
  } = props;

  return (
    <Switch
      data-testid={testID}
      size="xs"
      label={label as string}
      className={className}
      title={title}
      disabled={disabled}
      checked={checked}
      onChange={handleOnChange}
    />
  );
}
