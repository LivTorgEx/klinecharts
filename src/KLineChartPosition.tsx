import { useSymbol } from "./hooks/api/symbolHooks";
import { KLineChart } from "./KLineChart";
import { KLineChartBotPositionsContent } from "./position/KLineChartBotPositionsContent";

type Props = {
  botId: number;
  tokenId: number;
  /** Timeframes (seconds) the API provider supports for the token. */
  supportedTimeframes: readonly number[];
};

export function KLineChartPositionView({
  botId,
  tokenId,
  supportedTimeframes,
}: Props) {
  const token = useSymbol(tokenId);

  if (token === undefined) {
    console.error(
      `[KLineChartPositionView] symbol not found for tokenId=${tokenId} botId=${botId}`
    );
  }

  return (
    <KLineChart
      token={token}
      chartSettingName="Position"
      supportedTimeframes={supportedTimeframes}
    >
      {token && <KLineChartBotPositionsContent botId={botId} />}
    </KLineChart>
  );
}
