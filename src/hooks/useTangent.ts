import { useMemo } from "react";
import { tangentFor } from "../ci-curves/tangentFor";
import { DOMAINEND, DOMAINSTART } from "../constants";
import { IPoint } from "../types/IPoint";

export const useTangent = (selectedPoint: IPoint) => {
  return useMemo(
    () =>
      selectedPoint
        ? tangentFor(selectedPoint, {
            start: DOMAINSTART,
            end: DOMAINEND,
          })
        : [],
    [selectedPoint]
  );
};
