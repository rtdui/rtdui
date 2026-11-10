function scaleRem(remValue: string) {
  if (remValue === "0rem") {
    return "0rem";
  }

  return `calc(${remValue} * var(--rtdui-scale,1))`;
}

/**
 * 将CSS的长度值转化为指定单位的长度
 * - 如果值是数值, 则认为是px单位进行转换
 * - 如果值带px后缀, 进行转换
 * - 如果值由逗号或空格分隔, 则会对每个项分别进行转换
 * - 其它原样返回.
 */
function createConverter(units: string, { shouldScale = false } = {}) {
  function converter(value: unknown): string {
    if (value === 0 || value === "0") {
      return `0${units}`;
    }

    if (typeof value === "number") {
      const val = `${value / 16}${units}`;
      return shouldScale ? scaleRem(val) : val;
    }

    if (typeof value === "string") {
      // Number("") === 0 so exit early
      if (value === "") {
        return value;
      }
      if (
        value.startsWith("calc(") ||
        value.startsWith("clamp(") ||
        value.includes("rgba(")
      ) {
        return value;
      }

      if (value.includes(",")) {
        return value
          .split(",")
          .map((val) => converter(val))
          .join(",");
      }

      if (value.includes(" ")) {
        return value
          .split(" ")
          .map((val) => converter(val))
          .join(" ");
      }

      if (value.includes(units)) {
        return shouldScale ? scaleRem(value) : value;
      }

      const replaced = value.replace("px", "");
      if (!Number.isNaN(Number(replaced))) {
        const val = `${Number(replaced) / 16}${units}`;
        return shouldScale ? scaleRem(val) : val;
      }
    }

    return value as string;
  }

  return converter;
}

export const rem = createConverter("rem", { shouldScale: true });
export const em = createConverter("em");
