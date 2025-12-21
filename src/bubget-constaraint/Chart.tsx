import { AxisBottom, AxisLeft } from "@visx/axis";
import { curveMonotoneX } from "@visx/curve";
import { LinePath } from "@visx/shape";
import { COLOR, HEIGHT, MARGIN, TICKS, WIDTH } from "../constants";
import { useChartScale } from "../hooks/useChartScale";
import { IPoints } from "../types/IPoint";

export const Chart = ({ points }: IPoints) => {
  const innerWidth = WIDTH - MARGIN.left - MARGIN.right;
  const innerHeight = HEIGHT - MARGIN.top - MARGIN.bottom;

  const { xScale, yScale } = useChartScale({ innerHeight, innerWidth });

  return (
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
          data={points}
          curve={curveMonotoneX}
          x={(d) => xScale(d.x)}
          y={(d) => yScale(d.y)}
          stroke={COLOR}
          strokeWidth={2}
          fill="none"
        />
      </g>
    </svg>
  );
};
