type Point = { x: number; y: number };
type Curve = [Point, Point, Point, Point];

// The line leaves the stops at (0, SKY_HEIGHT) and climbs away to the right.
export const SKY_HEIGHT = 260;

const curves: Curve[] = [
  [
    { x: 0, y: SKY_HEIGHT },
    { x: 0, y: 130 },
    { x: 130, y: 105 },
    { x: 400, y: 105 },
  ],
  [
    { x: 400, y: 105 },
    { x: 670, y: 105 },
    { x: 760, y: 60 },
    { x: 1000, y: 0 },
  ],
];

const toPath = ([, c1, c2, end]: Curve) =>
  `C${[c1, c2, end].map(({ x, y }) => `${x} ${y}`).join(",")}`;

// Starts far below the stops; the page clips it at the bottom edge.
export const linePath = `M0 2500V${SKY_HEIGHT}${curves.map(toPath).join("")}L6000 -1250`;

// A second strand that crosses the first, as in the 銀河 logo.
export const strandPath = `M0 ${SKY_HEIGHT}C0 70,190 35,430 60S800 190,1080 130S1500 -60,2000 -120L6000 -600`;

/** Narrows a path, so that both lines still cross on a portrait screen. */
export const squeeze = (path: string, by: number) =>
  path.replace(/(-?\d+) (?=-?\d)/g, (_, x) => `${Math.round(x * by)} `);

function pointAt([p0, p1, p2, p3]: Curve, t: number) {
  const u = 1 - t;
  const at = (axis: keyof Point) =>
    u ** 3 * p0[axis] +
    3 * u ** 2 * t * p1[axis] +
    3 * u * t ** 2 * p2[axis] +
    t ** 3 * p3[axis];

  return { x: at("x"), y: at("y") };
}

// Stable per post, so stars keep their place between builds.
const scatter = (seed: string) =>
  [...seed].reduce((h, c) => (h * 31 + c.charCodeAt(0)) % 1009, 7) / 504 - 1;

type Post = { slug: string; title: string; date: Date; length: number };

/** Places posts along the line by date, newest nearest the stops. */
export function plotStars(posts: Post[]) {
  const times = posts.map(({ date }) => date.getTime());
  const newest = Math.max(...times);
  const span = newest - Math.min(...times) || 1;
  const longest = Math.max(...posts.map(({ length }) => length));

  return posts.map(({ slug, title, date, length }) => {
    const age = (newest - date.getTime()) / span;
    const t = 0.6 + age * 1.35;
    const { x, y } = pointAt(curves[t < 1 ? 0 : 1], t % 1);

    return {
      slug,
      title,
      x: Math.round(x),
      y: Math.round(y + scatter(slug) * (50 + age * 40)),
      radius: 1.5 + 3 * Math.sqrt(length / longest),
      twinkleSeconds: 4 + scatter(title) * 1.5,
    };
  });
}
