import { AxisBottom, AxisLeft } from "@visx/axis";
import { curveMonotoneX } from "@visx/curve";
import { LinePath } from "@visx/shape";
import { useState } from "react";
import {
  COLOR,
  HEIGHT,
  MARGIN,
  TATGENTCOLOR,
  TICKS,
  WIDTH,
} from "../constants";
import { useChartScale } from "../hooks/useChartScale";
import useKeybinding from "../hooks/useKeybinding";
import { useTangent } from "../hooks/useTangent";
import { IPoints } from "../types/IPoint";
import { PointTooltip } from "./PointTooltip";

export const TangentChart = ({ points }: IPoints) => {
  const innerWidth = WIDTH - MARGIN.left - MARGIN.right;
  const innerHeight = HEIGHT - MARGIN.top - MARGIN.bottom;

  const { xScale, yScale } = useChartScale({
    innerWidth,
    innerHeight,
  });

  const [selectedIndex, setSelectedIndex] = useState(0);
  const selectedPoint = points[selectedIndex];

  const tangent = useTangent(selectedPoint);

  useKeybinding("ArrowRight", () => {
    setSelectedIndex((i) => Math.min(i + 1, points.length - 1));
  });

  useKeybinding("ArrowLeft", () => {
    setSelectedIndex((i) => Math.max(i - 1, 0));
  });

  return (
    <>
      <PointTooltip
        selectedPoint={selectedPoint}
        tooltipPoint={{
          x: xScale(selectedPoint?.x),
          y: yScale(selectedPoint?.y),
        }}
      />
      <svg width={WIDTH} height={HEIGHT}>
        <g transform={`translate(${MARGIN.left},${MARGIN.top})`}>
          <AxisBottom
            top={innerHeight}
            scale={xScale}
            tickValues={TICKS}
            stroke="#fff"
            tickStroke="#fff"
            tickLabelProps={() => ({
              fill: "#fff",
              fontSize: 11,
              textAnchor: "middle",
            })}
          />

          <AxisLeft
            scale={yScale}
            tickValues={TICKS}
            stroke="#fff"
            tickStroke="#fff"
            tickLabelProps={() => ({
              fill: "#fff",
              fontSize: 11,
              textAnchor: "end",
              dx: "-0.25em",
              dy: "0.25em",
            })}
          />

          <LinePath
            defined={(d) => Number.isFinite(d.x) && Number.isFinite(d.y)}
            curve={curveMonotoneX}
            data={points}
            x={(d) => xScale(d.x)}
            y={(d) => yScale(d.y)}
            stroke={COLOR}
            strokeWidth={2}
            fill="none"
          />

          {points.map((p, i) => (
            <circle
              key={i}
              cx={xScale(p.x)}
              cy={yScale(p.y)}
              r={5}
              fill="transparent"
              style={{ cursor: "pointer" }}
              onClick={() => setSelectedIndex(i)}
            />
          ))}

          {selectedPoint && (
            <LinePath
              data={tangent}
              x={(d) => xScale(d.x)}
              y={(d) => yScale(d.y)}
              stroke={TATGENTCOLOR}
              strokeWidth={2}
              fill="none"
            />
          )}

          {selectedPoint && (
            <circle
              cx={xScale(selectedPoint.x)}
              cy={yScale(selectedPoint.y)}
              r={6}
              fill={TATGENTCOLOR}
            />
          )}
        </g>
      </svg>
    </>
  );
};
