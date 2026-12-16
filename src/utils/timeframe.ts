import type { PeriodType } from "klinecharts";
import type { TimeframePickerOption } from "@livtorgex/ui-kit";

import { TF_1M } from "../constants/app";

export type TimeframeGroup = "Seconds" | "Minutes" | "Hours" | "Days" | "Weeks";

export type TimeframeUnit = {
  periodType: PeriodType;
  seconds: number;
  shortSuffix: string;
  singular: string;
  plural: string;
  group: TimeframeGroup;
};

/** Units from the largest to the smallest; a timeframe uses the largest one dividing it exactly. */
const TIMEFRAME_UNITS: readonly TimeframeUnit[] = [
  {
    periodType: "week",
    seconds: 604_800,
    shortSuffix: "W",
    singular: "week",
    plural: "weeks",
    group: "Weeks",
  },
  {
    periodType: "day",
    seconds: 86_400,
    shortSuffix: "D",
    singular: "day",
    plural: "days",
    group: "Days",
  },
  {
    periodType: "hour",
    seconds: 3_600,
    shortSuffix: "H",
    singular: "hour",
    plural: "hours",
    group: "Hours",
  },
  {
    periodType: "minute",
    seconds: 60,
    shortSuffix: "m",
    singular: "minute",
    plural: "minutes",
    group: "Minutes",
  },
];

const SECOND_UNIT: TimeframeUnit = {
  periodType: "second",
  seconds: 1,
  shortSuffix: "s",
  singular: "second",
  plural: "seconds",
  group: "Seconds",
};

export type TimeframeSpan = { unit: TimeframeUnit; span: number };

/** Splits a timeframe (seconds) into the largest unit dividing it exactly and its span. */
export function resolveTimeframeSpan(timeframeSeconds: number): TimeframeSpan {
  const unit =
    TIMEFRAME_UNITS.find(({ seconds }) => timeframeSeconds % seconds === 0) ??
    SECOND_UNIT;

  return { unit, span: timeframeSeconds / unit.seconds };
}

function isTimeframeValue(value: number): boolean {
  return Number.isInteger(value) && value > 0;
}

/** Positive integer timeframes, deduplicated and sorted ascending. */
export function normalizeTimeframes(values: readonly number[]): number[] {
  return [...new Set(values.filter(isTimeframeValue))].sort((a, b) => a - b);
}

/** One `TimeframePicker` option per supported timeframe, in ascending order. */
export function timeframePickerOptions(
  supportedTimeframes: readonly number[]
): TimeframePickerOption[] {
  return normalizeTimeframes(supportedTimeframes).map((value) => {
    const { unit, span } = resolveTimeframeSpan(value);

    return {
      value: String(value),
      label: `${span}${unit.shortSuffix}`,
      menuLabel: `${span} ${span === 1 ? unit.singular : unit.plural}`,
      group: unit.group,
    };
  });
}

/**
 * The timeframe the chart shows: the stored one when supported; otherwise 1 minute when
 * supported, else the smallest supported one. Without supported timeframes (still loading)
 * the stored one stays.
 */
export function resolveEffectiveTimeframe(
  storedTimeframe: number,
  supportedTimeframes: readonly number[]
): number {
  const supported = normalizeTimeframes(supportedTimeframes);

  if (supported.length === 0 || supported.includes(storedTimeframe)) {
    return storedTimeframe;
  }

  return supported.includes(TF_1M) ? TF_1M : supported[0];
}

/**
 * The stored favorites after the picker changed the supported ones: favorites outside the
 * supported timeframes (kept for other providers) plus the picked ones.
 */
export function mergeFavoriteTimeframes(
  storedFavorites: readonly number[],
  supportedTimeframes: readonly number[],
  pickedFavorites: readonly number[]
): number[] {
  return normalizeTimeframes([
    ...storedFavorites.filter((value) => !supportedTimeframes.includes(value)),
    ...pickedFavorites,
  ]);
}
