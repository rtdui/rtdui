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

    return {
      transitionProperty: presetTransitions[transition].transitionProperty,
      ...shared,
      ...presetTransitions[transition].common,
      ...presetTransitions[transition][transitionStatusMapping[status]],
    };
  }

  return {
    transitionProperty: transition.transitionProperty,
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
