import { useChartSettings } from "../context/chartSettings";
import { KLineChartFinishedPositions } from "./KLineChartFinishedPositions";
import { KLineChartProgressPositions } from "./KLineChartProgressPositions";

type Props = {
  botId: number;
};

export function KLineChartBotPositionsContent({ botId }: Props) {
  const { position } = useChartSettings();

  return (
    <>
      {position.showFinished && <KLineChartFinishedPositions botId={botId} />}
      <KLineChartProgressPositions botId={botId} />
    </>
  );
}
