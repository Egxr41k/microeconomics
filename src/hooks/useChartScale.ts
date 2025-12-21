import { scaleLinear } from "@visx/scale";
import { useMemo } from "react";
import { DOMAINEND, DOMAINSTART } from "../constants";

interface IScale {
  innerWidth: number;
  innerHeight: number;
}

export const useChartScale = (scaleProps: IScale) => {
  const domain = [DOMAINSTART, DOMAINEND];

  const xScale = useMemo(
    () =>
      scaleLinear<number>({
        domain: domain,
        range: [0, scaleProps.innerWidth],
      }),
    [innerWidth]
  );

  const yScale = useMemo(
    () =>
      scaleLinear<number>({
        domain: domain,
        range: [scaleProps.innerHeight, 0],
      }),
    [innerHeight]
  );

  return { xScale, yScale };
};
