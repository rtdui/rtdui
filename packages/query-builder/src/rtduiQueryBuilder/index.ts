import {
  jsonLogicAdditionalOperators,
  type Controls,
  type FullField,
} from "react-querybuilder";
import jsonLogic from "json-logic-js";
import { RtduiActionElement } from "./RtduiActionElement";
import { RtduiNotToggle } from "./RtduiNotToggle";
import { RtduiShiftActions } from "./RtduiShiftActions";
import { RtduiValueEditor } from "./RtduiValueEditor";
import { RtduiValueSelector } from "./RtduiValueSelector";

export * from "react-querybuilder";

// 为jsonlogic注册额外的startsWith和endsWith运算
for (const [op, func] of Object.entries(jsonLogicAdditionalOperators)) {
  jsonLogic.add_operation(op, func);
}

export const rtduiControlElements = {
  actionElement: RtduiActionElement,
  notToggle: RtduiNotToggle,
  shiftActions: RtduiShiftActions,
  valueEditor: RtduiValueEditor,
  valueSelector: RtduiValueSelector,
} satisfies Partial<Controls<FullField, string>>;
