export const HEIGHT = 500;
export const WIDTH = 500;

export const DOMAINSTART = 0;
export const DOMAINEND = 10;
export const TICKS = Array.from(
  { length: DOMAINEND - DOMAINSTART + 1 },
  (_, i) => i + DOMAINSTART
);
export const MARGIN = { top: 10, right: 10, bottom: 20, left: 20 };

export const COLOR = "#38bdf8";
export const TATGENTCOLOR = "#089bdc";
