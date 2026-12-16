import { useMemo } from "react";
import { TimeframePicker } from "@livtorgex/ui-kit";

import { useChartSettings } from "../context/chartSettings";
import type { ChartSettings } from "../types/client/chart";
import { partialUpdateChartSettings } from "../utils/chart";
import {
  mergeFavoriteTimeframes,
  normalizeTimeframes,
  timeframePickerOptions,
} from "../utils/timeframe";

type Props = {
  name: string;
  /** Timeframes (seconds) the API provider supports for the chart's symbol. */
  supportedTimeframes: readonly number[];
};

export function TradingKLineChartControls({
  name,
  supportedTimeframes,
}: Props) {
  const settings = useChartSettings();
  const supported = useMemo(
    () => normalizeTimeframes(supportedTimeframes),
    [supportedTimeframes]
  );
  const options = useMemo(() => timeframePickerOptions(supported), [supported]);

  function updateSettings(
    update: Partial<Pick<ChartSettings, "timeframe" | "favoriteTimeframes">>
  ) {
    partialUpdateChartSettings(name, update);
    window.dispatchEvent(
      new CustomEvent("klinechart:settings-updated", { detail: { name } })
    );
  }

  if (options.length === 0) {
    return null;
  }

  return (
    <TimeframePicker
      ariaLabel="Chart timeframe"
      options={options}
      value={String(settings.timeframe)}
      onChange={(value) => updateSettings({ timeframe: Number(value) })}
      favorites={settings.favoriteTimeframes
        .filter((value) => supported.includes(value))
        .map(String)}
      onFavoritesChange={(values) =>
        updateSettings({
          favoriteTimeframes: mergeFavoriteTimeframes(
            settings.favoriteTimeframes,
            supported,
            values.map(Number)
          ),
        })
      }
    />
  );
}
