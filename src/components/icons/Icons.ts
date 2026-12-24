/* eslint-disable @typescript-eslint/ban-ts-comment */
// ignoring because tsc does not load @astro/ts-plugin
// https://github.com/withastro/language-tools/issues/479#issuecomment-1419233268
// @ts-ignore
import Github from "@/components/icons/Github.astro";
// @ts-ignore
import Linkedin from "@/components/icons/Linkedin.astro";
// @ts-ignore
import Mail from "@/components/icons/Mail.astro";
// @ts-ignore
import Qiita from "@/components/icons/Qiita.astro";
// @ts-ignore
import Rss from "@/components/icons/Rss.astro";

export interface IconProps {
  class?: string;
}

export const Icon = {
  Github,
  Linkedin,
  Mail,
  Qiita,
  Rss,
};
