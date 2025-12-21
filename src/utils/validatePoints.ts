import { DOMAINEND, DOMAINSTART } from "../constants";
import { IPoint } from "../types/IPoint";

export const validatePoints = (points: IPoint[]) =>
  points
    .sort((a, b) => a.x - b.x)
    .filter(
      (point) =>
        Number.isFinite(point.x) &&
        Number.isFinite(point.y) &&
        point.x > DOMAINSTART &&
        point.y > DOMAINSTART &&
        point.x <= DOMAINEND &&
        point.y <= DOMAINEND
    );

export const validatePoints2 = (points: IPoint[]) =>
  points.filter((point) => {
    const isIntegerX = point.x % 1 === 0;
    const isIntegerY = point.y % 1 === 0;

    const isOnAxis = point.x === 0 || point.y === 0;
    const isNonNegative = point.x >= 0 && point.y >= 0;

    return (isNonNegative && isIntegerX && isIntegerY) || isOnAxis;
  });
