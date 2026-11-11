import { Button } from "@rtdui/core";
import { type ShiftActionsProps } from "react-querybuilder";

export function RtduiShiftActions(props: ShiftActionsProps) {
  const {
    shiftUp,
    shiftDown,
    shiftUpDisabled,
    shiftDownDisabled,
    disabled,
    className,
    labels,
    titles,
    testID,
  } = props;

  return (
    <div data-testid={testID} className={className}>
      <Button
        type="button"
        size="xs"
        disabled={disabled || shiftUpDisabled}
        onClick={shiftUp}
        title={titles?.shiftUp}
      >
        {labels?.shiftUp}
      </Button>
      <Button
        type="button"
        size="xs"
        disabled={disabled || shiftDownDisabled}
        onClick={shiftDown}
        title={titles?.shiftDown}
      >
        {labels?.shiftDown}
      </Button>
    </div>
  );
}

RtduiShiftActions.displayName = "MantineShiftActions";
