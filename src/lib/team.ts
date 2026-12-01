import { site } from "@/content/site";
import { confirmed } from "@/lib/styles";

export const teamReady = site.team.members.some((m) => confirmed(m.bio));

export const visibleNav = site.nav.filter((l) => teamReady || l.href !== "/team");
