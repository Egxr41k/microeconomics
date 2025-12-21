import { TooltipWithBounds, useTooltip } from "@visx/tooltip";
import { useMemo } from "react";
import { IPoint } from "../types/IPoint";

interface Props {
  selectedPoint: IPoint;
  tooltipPoint: IPoint;
}

export const PointTooltip = ({ selectedPoint, tooltipPoint }: Props) => {
  const { tooltipData, tooltipLeft, tooltipTop, showTooltip, hideTooltip } =
    useTooltip<IPoint>();

  const updateTooltip = useMemo(
    () =>
      showTooltip({
        tooltipData: selectedPoint,
        tooltipLeft: tooltipPoint.x,
        tooltipTop: tooltipPoint.y,
      }),
    [selectedPoint]
  );

  if (!tooltipData) return null;

  return (
    <TooltipWithBounds
      left={tooltipLeft}
      top={tooltipTop}
      //className="bg-gray-900 border-gray-300 text-white rounded-md w-40 p-2"
      style={{
        backgroundColor: "#020617",
        color: "#fff",
        border: "1px solid #334155",
        borderRadius: 6,
        padding: "6px 8px",
        fontSize: 12,
        width: "200px",
      }}
    >
      <div>x: {tooltipData.x.toFixed(2)}</div>
      <div>y: {tooltipData.y.toFixed(2)}</div>
      <div>
        MRS: {tooltipData.y.toFixed(2)}/{tooltipData.x.toFixed(2)} ={" "}
        {-(tooltipData.y / tooltipData.x).toFixed(2)}
      </div>
    </TooltipWithBounds>
  );
};
