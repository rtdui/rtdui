import { useLayoutEffect } from "react";

const isClient = typeof document !== "undefined";
const noop = function noop() {};

/**
 * useLayoutEffect在SSR时什么都不做, 但会出现控制台警告
 * 该Hook用于在SSR时消除警告
 */
export const useModernLayoutEffect = isClient ? useLayoutEffect : noop;
