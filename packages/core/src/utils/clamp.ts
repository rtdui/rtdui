/**
 * 把一个值限制在一个上限和下限之间，当这个值超过最小值是取最小值,超过最大值时取最大值
 * 功能上等同于CSS中的clamp函数.
 */
export function clamp(value: number, min: number, max: number): number {
  if (!Number.isFinite(value)) return min;
  return Math.max(min, Math.min(Math.round(value), max));
}
