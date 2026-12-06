import type { ImageMedia } from "./types";

/**
 * MEET THE TEAM
 *
 * Empty until OSDO supplies photographs, names and roles. Nothing here may be
 * invented: no names, titles, biographies or generated portraits.
 * While the site is a preview (site.live false) the section shows clearly
 * marked placeholders; once live it stays hidden until members are added.
 * The layout adapts to any team size.
 */
export type TeamMember = {
  name: string;
  role?: string;
  /** Optional short line; leave out unless supplied. */
  bio?: string;
  portrait?: ImageMedia;
  founder?: boolean;
};

export const team: TeamMember[] = [];

/** Optional collective office photograph. */
export const teamPhoto: ImageMedia | null = null;
