export const SKY_HEIGHT = 260;

// Starts far below the stops; the page clips it at the bottom edge.
export const linePath =
  "M0 2500V260C0 130,130 105,400 105C670 105,760 60,1000 0L6000 -1250";

// A second strand that crosses the first, as in the 銀河 logo.
export const strandPath =
  "M0 260C0 70,190 35,430 60S800 190,1080 130S1500 -60,2000 -120L6000 -600";

/** Narrows a path, so that both lines still cross on a portrait screen. */
export const squeeze = (path: string, by: number) =>
  path.replace(/(-?\d+) (?=-?\d)/g, (_, x) => `${Math.round(x * by)} `);

/** x, y, radius and seconds per twinkle */
export const stars = [
  [143, 82, 3.7, 4.5],
  [285, 59, 3, 2.9],
  [291, 113, 2.3, 2.8],
  [292, 139, 3, 4.1],
  [316, 73, 2.3, 4.3],
  [317, 55, 3.1, 3.6],
  [344, 84, 3.1, 4],
  [388, 101, 2.4, 2.8],
  [389, 126, 3.1, 4.1],
  [398, 88, 3, 3.4],
  [410, 152, 3, 3.2],
  [429, 124, 3, 5.4],
  [455, 119, 2.4, 4.2],
  [471, 113, 2.9, 2.9],
  [482, 166, 3, 3.8],
  [482, 142, 3.2, 3.3],
  [484, 103, 2.5, 4.1],
  [490, 181, 2.9, 4.2],
  [496, 157, 4.5, 5],
  [501, 99, 2.6, 5],
  [503, 123, 3.2, 2.7],
  [511, 165, 3.4, 5],
  [539, 165, 3.8, 4.5],
  [545, 106, 3.4, 4.2],
  [549, 89, 3.3, 3],
  [560, 111, 2.1, 4.4],
  [563, 79, 3.2, 4],
  [663, 99, 3.5, 4.6],
  [886, 69, 2.4, 4],
  [906, 61, 3.6, 3.1],
  [908, 101, 3.6, 3.5],
  [965, 47, 3.7, 4.2],
] as const;
