import { useSymbolKeyFromAll } from "./hooks/api/symbolHooks";
import { BotSchema } from "./types/client/bot";
import { KLineChart } from "./KLineChart";
import { KLineChartBotPositionsContent } from "./position/KLineChartBotPositionsContent";

type Props = {
  bot: BotSchema;
  /** Timeframes (seconds) the API provider supports for the bot's symbol. */
  supportedTimeframes: readonly number[];
};

export function KLineChartBot({ bot, supportedTimeframes }: Props) {
  const token = useSymbolKeyFromAll(bot.symbol_key);

  if (token === undefined) {
    console.error(
      `[KLineChartBot] symbol not found for bot.symbol_key=${bot.symbol_key}`
    );
  }

  return (
    <KLineChart
      token={token}
      chartSettingName="Bot"
      supportedTimeframes={supportedTimeframes}
      height={600}
    >
      {token && <KLineChartBotPositionsContent botId={bot.id} />}
    </KLineChart>
  );
}
