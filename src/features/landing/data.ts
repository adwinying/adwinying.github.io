import type { Icon } from "@/components/icons/Icons";

type Project = {
  title: string;
  description: string;
  url: string;
};
export const projects = [
  {
    title: "The Maestro",
    description:
      "A wireless 60% ortho split keyboard with a built-in trackball, powered by ZMK.",
    url: "https://github.com/adwinying/zmk-config-the_maestro",
  },
  {
    title: "php",
    description:
      "Standalone PHP binaries repackaged into GitHub Releases, no build required.",
    url: "https://github.com/adwinying/php",
  },
  {
    title: "Kindash",
    description:
      "Turns a Kindle's screensaver into a dashboard, using Bun and Elysia.",
    url: "https://github.com/adwinying/kindash",
  },
  {
    title: "WeatherOTG",
    description: "A simple weather app powered by Golang + HTMX.",
    url: "https://weatherotg.onrender.com",
  },
  {
    title: "PinIt",
    description: "A full-stack Pinterest clone built with Remix and Prisma.",
    url: "https://pinit.fly.dev/",
  },
  {
    title: "Hotel Hamlet",
    description:
      "A hotel website with a built-in reservation system, powered by Laravel, Inertia.js and Vue.",
    url: "https://hotel-hamlet.fly.dev/admin",
  },
  {
    title: "Roguelike2",
    description:
      "A web-based roguelike dungeon game built with React and Jotai.",
    url: "https://iadw.in/roguelike2",
  },
  {
    title: "Webdev",
    description:
      "Common web development services in one Docker Compose file, including MySQL, PostgreSQL and Redis.",
    url: "https://github.com/adwinying/webdev",
  },
  {
    title: "Server Provisioning",
    description: "Homelab infrastructure as code, using Terraform and Ansible.",
    url: "https://github.com/adwinying/server-provisioning",
  },
] satisfies Project[];

type Connect = {
  title: string;
  icon: keyof typeof Icon;
  url: string;
};
export const connect = [
  {
    title: "LinkedIn",
    icon: "Linkedin",
    url: "https://linkedin.com/in/adwinying",
  },
  {
    title: "GitHub",
    icon: "Github",
    url: "https://github.com/adwinying",
  },
  {
    title: "Qiita",
    icon: "Qiita",
    url: "https://qiita.com/adwin",
  },
  {
    title: "Email",
    icon: "Mail",
    url: "mailto:adwinying[at]gmail[dot]com",
  },
] satisfies Connect[];
