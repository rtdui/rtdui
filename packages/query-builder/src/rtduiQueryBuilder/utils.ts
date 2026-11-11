import {
	type FullOption,
	type FullOptionList,
	isOptionGroupArray,
	parseNumber,
	uniqOptList,
} from "react-querybuilder";

export const optionListToComboboxData = (list: FullOptionList<FullOption>) => {
	const uniqList = uniqOptList(list);
	return isOptionGroupArray(uniqList)
		? uniqList.map((og) => ({ ...og, group: og.label, items: og.options }))
		: uniqList;
};

export const toNumberInputValue = (val: number | string) => {
	if (typeof val === "number") return val;
	const valParsed = parseNumber(val, { parseNumbers: "native" });
	if (!Number.isNaN(valParsed)) return valParsed;
	return "";
};
