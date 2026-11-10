import { convertBetweenCases } from "../utils";
import {
  type TransitionType,
  presetTransitions,
  type TransitionDuration,
} from "./transitions";

export const transitionStatusMapping = {
  entering: "in",
  entered: "in",
  exiting: "out",
  exited: "out",
  unmounted: "out",
} as const;

export type TransitionStatus = keyof typeof transitionStatusMapping;

type Options = {
  transition: TransitionType;
  status: TransitionStatus;
  duration: TransitionDuration;
  timingFunction: React.CSSProperties["transitionTimingFunction"];
};

export function getTransitionStyles(options: Options): React.CSSProperties {
  const { transition, status, duration, timingFunction } = options;
  const shared = {
    transitionDuration: `${getDuration(status, duration)}ms`,
    transitionTimingFunction: timingFunction,
  };

  if (typeof transition === "string") {
    if (!(transition in presetTransitions)) {
      return {};
    }

    const presetTransition = presetTransitions[transition];
    const transitionProperty =
      presetTransition.transitionProperty ??
      Object.keys(presetTransition.out)
        .map((d) => convertBetweenCases(d, "kebab"))
        .join(",");

    return {
      transitionProperty,
      ...shared,
      ...presetTransition.common,
      ...presetTransition[transitionStatusMapping[status]],
    };
  }

  const transitionProperty =
    transition.transitionProperty ??
    Object.keys(transition.out)
      .map((d) => convertBetweenCases(d, "kebab"))
      .join(",");
  return {
    transitionProperty,
    ...shared,
    ...transition.common,
    ...transition[transitionStatusMapping[status]],
  };
}

const getDuration = (
  status: TransitionStatus,
  duration: TransitionDuration,
) => {
  if (typeof duration === "number") {
    return duration;
  }
  if (status === "entering") {
    return duration.enter ?? 250;
  }
  return duration.exit ?? duration.enter ?? 250;
};
