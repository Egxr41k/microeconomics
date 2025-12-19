import { AxisBottom, AxisLeft } from "@visx/axis";
import { curveMonotoneX } from "@visx/curve";
import { localPoint } from "@visx/event";
import { scaleLinear } from "@visx/scale";
import { LinePath } from "@visx/shape";
import { TooltipWithBounds, useTooltip } from "@visx/tooltip";
import { useMemo, useState } from "react";
import useKeybinding from "../hooks/useKeybinding";
import { IPoint } from "../types/IPoint";

const DOMAIN: [number, number] = [0, 10];
const TICKS = Array.from({ length: 11 }, (_, i) => i);

type Props = {
  points: IPoint[];
  width?: number;
  height?: number;
  color?: string;
};

export const SingleChartVisX = ({
  points,
  width = 500,
  height = 500,
  color = "#38bdf8",
}: Props) => {
  const margin = { top: 20, right: 30, bottom: 40, left: 50 };

  const { tooltipData, tooltipLeft, tooltipTop, showTooltip, hideTooltip } =
    useTooltip<IPoint>();

  const sortedPoints = useMemo(
    () => [...points].sort((a, b) => a.x - b.x),
    [points]
  );

  const innerWidth = width - margin.left - margin.right;
  const innerHeight = height - margin.top - margin.bottom;

  const [selectedPoint, setSelectedPoint] = useState<IPoint | null>(null);

  /** SCALE */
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

  /** КАСАТЕЛЬНАЯ */
  const tangentFor = (point: IPoint): IPoint[] => {
    if (point.x === 0) return [];

    const k = -point.y / point.x;
    const b = 2 * point.y;

    return Array.from({ length: 200 }, (_, i) => {
      const x = DOMAIN[0] + (i / 199) * (DOMAIN[1] - DOMAIN[0]);
      return { x, y: k * x + b };
    });
  };

  const tangent = selectedPoint ? tangentFor(selectedPoint) : [];

  useKeybinding("ArrowRight", () => {
    const newPoint = selectedPoint
      ? points[points.indexOf(selectedPoint) + 1]
      : points[0];

    setSelectedPoint(newPoint);

    showTooltip((prev) => ({
      ...prev,
      tooltipLeft:
        prev.tooltipLeft! * Math.abs(1 + (selectedPoint!.x - newPoint.x)),
      tooltipTop:
        prev.tooltipTop! * Math.abs(1 + (selectedPoint!.y - newPoint.y)),
      tooltipData: newPoint,
    }));

    setSelectedPoint(newPoint);
  });

  useKeybinding("ArrowLeft", () => {
    setSelectedPoint((prev) =>
      prev ? points[points.indexOf(prev) - 1] : points[points.length - 1]
    );

    const newPoint = selectedPoint
      ? points[points.indexOf(selectedPoint) - 1]
      : points[points.length - 1];

    showTooltip((prev) => ({
      ...prev,
      tooltipLeft:
        prev.tooltipLeft! * Math.abs(1 + (selectedPoint!.x - newPoint.x)),
      tooltipTop:
        prev.tooltipTop! * Math.abs(1 + (selectedPoint!.y - newPoint.y)),
      tooltipData: newPoint,
    }));

    setSelectedPoint(newPoint);
  });

  return (
    <>
      {tooltipData && (
        <TooltipWithBounds
          left={tooltipLeft}
          top={tooltipTop}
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
            mrs: {tooltipData.x.toFixed(2)}/{tooltipData.y.toFixed(2)} ={"-"}
            {(tooltipData.x / tooltipData.y).toFixed(2)}
          </div>
        </TooltipWithBounds>
      )}
      <svg width={width} height={height}>
        <g transform={`translate(${margin.left},${margin.top})`}>
          {/* ОСИ */}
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

          {/* ОСНОВНАЯ КРИВАЯ */}
          <LinePath
            defined={(d) => Number.isFinite(d.x) && Number.isFinite(d.y)}
            curve={curveMonotoneX}
            data={sortedPoints}
            x={(d) => xScale(d.x)}
            y={(d) => yScale(d.y)}
            stroke={color}
            strokeWidth={2}
            fill="none"
          />

          {/* ТОЧКИ */}
          {sortedPoints.map((p, i) => (
            <circle
              key={i}
              cx={xScale(p.x)}
              cy={yScale(p.y)}
              r={5}
              fill="transparent"
              style={{ cursor: "pointer" }}
              onClick={(e) => {
                setSelectedPoint(p);

                const coords = localPoint(e);
                if (!coords) return;

                showTooltip({
                  tooltipData: p,
                  tooltipLeft: coords.x,
                  tooltipTop: coords.y,
                });
              }}
            />
          ))}

          {/* КАСАТЕЛЬНАЯ */}
          {selectedPoint && (
            <LinePath
              data={tangent}
              x={(d) => xScale(d.x)}
              y={(d) => yScale(d.y)}
              stroke="#089bdc"
              strokeWidth={2}
              fill="none"
            />
          )}

          {/* ВЫБРАННАЯ ТОЧКА */}
          {selectedPoint && (
            <circle
              cx={xScale(selectedPoint.x)}
              cy={yScale(selectedPoint.y)}
              r={6}
              fill="#089bdc"
            />
          )}
        </g>
      </svg>
    </>
  );
};
