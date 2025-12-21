import { IPoint } from "../types/IPoint";

export interface IDomain {
  start: number;
  end: number;
}

export const tangentFor = (point: IPoint | null, domain: IDomain): IPoint[] => {
  if (!point || point.x === 0) return [];

  const k = -point.y / point.x;
  const b = 2 * point.y;

  return Array.from({ length: 200 }, (_, i) => {
    const x = domain.start + (i / 199) * (domain.end - domain.start);
    return { x, y: k * x + b };
  });
};
