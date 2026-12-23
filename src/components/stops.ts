export const stops = [
  { name: "Projects", url: "/projects" },
  { name: "Blog", url: "/blog" },
  { name: "Talks", url: "/talks" },
] as const;

// Shared by the main page and the header, so the rings travel between the two.
export const ringTransition = (stop: string) =>
  `view-transition-name: ring-${stop}`;

export type StopName = (typeof stops)[number]["name"];
