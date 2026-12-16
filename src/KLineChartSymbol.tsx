import { PropsWithChildren } from "react";
import { useSymbol } from "./hooks/api/symbolHooks";
import { KLineChart } from "./KLineChart";

type Props = PropsWithChildren<{
  symbolId: number;
  /** Timeframes (seconds) the API provider supports for the symbol. */
  supportedTimeframes: readonly number[];
}>;

export function KLineChartSymbol({
  symbolId,
  supportedTimeframes,
  children,
}: Props) {
  const token = useSymbol(symbolId);

  if (symbolId !== undefined && token === undefined) {
    console.error(`[KLineChartSymbol] symbol not found for id=${symbolId}`);
  }

  return (
    <KLineChart
      token={token}
      chartSettingName="Symbol"
      supportedTimeframes={supportedTimeframes}
      height={600}
    >
      {children}
    </KLineChart>
  );
}
