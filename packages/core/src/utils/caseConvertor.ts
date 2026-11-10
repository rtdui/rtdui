export type CaseFormat = "camel" | "pascal" | "snake" | "kebab";

/** 转化为空格分隔的单词 */
function tokeniseCase(value: string): string[] {
  return value
    .trim()
    .replace(/([a-z0-9])([A-Z])/g, "$1 $2") // camel 边界: fooBar -> foo Bar
    .replace(/([A-Z]+)([A-Z][a-z])/g, "$1 $2") // 缩写边界: XMLHttp -> XML Http
    .replace(/[^a-zA-Z0-9]+/g, " ")
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .map((word) => word.toLowerCase());
}

function capitalise(word: string): string {
  return word.charAt(0).toUpperCase() + word.slice(1);
}

export function convertBetweenCases(
  value: string,
  targetFormat: CaseFormat,
): string {
  const trimmed = String(value).trim();
  // 摘出 CSS 自定义属性前缀（--），转换完成后再补回
  const prefix = trimmed.startsWith("--") ? "--" : "";
  const rest = prefix ? trimmed.slice(2) : trimmed;

  // 先统一转化为空格分隔的单词数组
  const words = tokeniseCase(rest);

  if (words.length === 0) {
    return prefix;
  }

  // 根据目标Case格式输出
  switch (targetFormat) {
    case "camel":
      return words[0] + words.slice(1).map(capitalise).join("");
    case "pascal":
      return words.map(capitalise).join("");
    case "snake":
      return words.join("_");
    case "kebab":
      // 补回CSS的自定义属性前缀
      return prefix + words.join("-");
    default:
      throw new Error("Unsupported format type");
  }
}
