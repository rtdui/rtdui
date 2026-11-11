import { Button } from "@rtdui/core";
import { type ActionProps } from "react-querybuilder";

export type RtduiActionProps = ActionProps;

/**
 * The base component for all button-type controls. Receives props per the ActionProps interface and can be any of the following controls:
 *   addGroupAction
 *   addRuleAction
 *   cloneGroupAction
 *   cloneRuleAction
 *   lockGroupAction
 *   lockRuleAction
 *   muteGroupAction
 *   muteRuleAction
 *   removeGroupAction
 *   removeRuleAction
 */
export function RtduiActionElement(props: RtduiActionProps) {
  const {
    className,
    handleOnClick,
    label,
    title,
    disabled,
    disabledTranslation,
    testID,
    ruleOrGroup,
    path,
    level,
    context,
    validation,
    schema,
    ...others
  } = props;

  return (
    <Button
      size="xs"
      data-testid={testID}
      type="button"
      className={className}
      title={
        disabledTranslation && disabled ? disabledTranslation.title : title
      }
      onClick={handleOnClick}
      disabled={disabled && !disabledTranslation}
      {...others}
    >
      {disabledTranslation && disabled ? disabledTranslation.label : label}
    </Button>
  );
}
