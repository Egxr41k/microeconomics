import { AxisBottom, AxisLeft } from "@visx/axis";
import { curveMonotoneX } from "@visx/curve";
import { scaleLinear } from "@visx/scale";
import { LinePath } from "@visx/shape";
import { useMemo } from "react";
import { IPoint } from "../types/IPoint";

const DOMAIN: [number, number] = [0, 10];
const TICKS = Array.from({ length: 10 }, (_, i) => i + 1);

type Props = {
  points: IPoint[];
  width?: number;
  height?: number;
  color?: string;
};

export const Chart = ({
  points,
  width = 500,
  height = 500,
  color = "#62aeee",
}: Props) => {
  const margin = { top: 20, right: 30, bottom: 40, left: 50 };

  const sortedPoints = useMemo(
    () =>
      [...points]
        .filter(
          (p) =>
            Number.isFinite(p.x) &&
            Number.isFinite(p.y) &&
            p.x >= DOMAIN[0] &&
            p.x <= DOMAIN[1] &&
            p.y >= DOMAIN[0] &&
            p.y <= DOMAIN[1]
        )
        .sort((a, b) => a.x - b.x),
    [points]
  );

  const innerWidth = width - margin.left - margin.right;
  const innerHeight = height - margin.top - margin.bottom;

  const xScale = useMemo(
    () =>
      scaleLinear<number>({
        domain: DOMAIN,
        range: [0, innerWidth],
      }),
    [innerWidth]
  );

  const yScale = useMemo(
    () =>
      scaleLinear<number>({
        domain: DOMAIN,
        range: [innerHeight, 0],
      }),
    [innerHeight]
  );

  return (
    <svg width={width} height={height}>
      {/* BACKGROUND */}
      <rect width={width} height={height} fill="#020617" />

      <g transform={`translate(${margin.left},${margin.top})`}>
        {/* X AXIS */}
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

        {/* Y AXIS */}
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

        {/* LINE */}
        <LinePath
          data={sortedPoints}
          curve={curveMonotoneX}
          x={(d) => xScale(d.x)}
          y={(d) => yScale(d.y)}
          stroke={color}
          strokeWidth={2}
          fill="none"
        />
      </g>
    </svg>
  );
};
