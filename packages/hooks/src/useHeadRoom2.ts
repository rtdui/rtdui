import {
  useWindowScroll,
  useIsomorphicEffect,
  usePrevious,
} from "@mantine/hooks";
import { useEffectEvent } from "react";

export const isFixed = (current: number, fixedAt: number) => current <= fixedAt;
export const isPinned = (current: number, previous: number) =>
  current <= previous;
export const isReleased = (
  current: number,
  previous: number,
  fixedAt: number,
) => !isPinned(current, previous) && !isFixed(current, fixedAt);

interface UseHeadroomInput {
  /** Number in px at which element should be fixed */
  fixedAt?: number;

  /** Called when element is pinned */
  onPin?: () => void;

  /** Called when element is at fixed position */
  onFix?: () => void;

  /** Called when element is unpinned */
  onRelease?: () => void;
}

/** 使用usePrevious替代,为了兼容iOS的滚动 */
export function useHeadroom2({
  fixedAt = 0,
  onPin,
  onFix,
  onRelease,
}: UseHeadroomInput = {}) {
  const onPinEvent = useEffectEvent(() => onPin?.());
  const onReleaseEvent = useEffectEvent(() => onRelease?.());
  const onFixEvent = useEffectEvent(() => onFix?.());

  const [{ y: scrollPosition }] = useWindowScroll();
  const previous = usePrevious(scrollPosition)!;

  useIsomorphicEffect(() => {
    if (isPinned(scrollPosition, previous)) {
      onPinEvent();
    }
    if (isFixed(scrollPosition, fixedAt)) {
      onFixEvent();
    }
    if (isReleased(scrollPosition, previous, fixedAt)) {
      onReleaseEvent();
    }
  }, [scrollPosition, fixedAt]);

  if (isPinned(scrollPosition, previous)) {
    return true;
  }

  if (isFixed(scrollPosition, fixedAt)) {
    return true;
  }

  return false;
}
