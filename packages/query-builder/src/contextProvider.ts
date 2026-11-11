import { getCompatContextProvider } from "react-querybuilder";
import { translations } from "./locale/zh";
import { rtduiControlElements } from "./rtduiQueryBuilder";

export const RtduiQueryBuilderProvider = getCompatContextProvider({
  controlElements: rtduiControlElements,
  translations: translations,
  controlClassnames: {
    queryBuilder: "bg-base-100",
    ruleGroup: "flex flex-col gap-4 p-4 bg-base-200 rounded-md first:p-2",
    header: "flex items-center gap-4",
    body: "flex flex-col gap-2",
    rule: "flex flex-nowrap items-center gap-4",
  },
});
