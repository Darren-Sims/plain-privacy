/**
 * The situation groups shown on the home page ("What's happening?").
 * Five groups, as in the Home outline in docs/page-outlines.md.
 * Labels and descriptions come from the design canvas, with
 * "Everyday and family" split into two.
 */
export interface Group {
  slug: string;
  label: string;
  /** One line under the label on the home page */
  description: string;
  /** Opening paragraph on the group page */
  intro: string;
  /** Optional boxed warning beside the guides on the group page */
  urgent?: { heading: string; text: string };
}

export const groups = [
  {
    slug: 'something-new',
    label: "I've got something new",
    description: 'A phone, computer, smart speaker or doorbell',
    intro:
      'Guides for setting up a new phone, tablet or computer, and smart devices at home. Pick the one closest to what you have.',
  },
  {
    slug: 'something-gone-wrong',
    label: "Something's gone wrong",
    description: 'A leak, a hacked account or unwanted calls and post',
    intro:
      "Guides for when your details have been leaked, someone has got into an account, or companies keep contacting you. Pick the one closest to what's happened.",
    urgent: {
      heading: 'Has money left your account?',
      text: 'Phone your bank now. Use the number on the back of your card, not one from a message.',
    },
  },
  {
    slug: 'something-ending',
    label: "Something's ending",
    description: 'Closing accounts, a death in the family or passing on a device',
    intro:
      "Guides for when something comes to an end: an account, a device you're passing on, or a relative's affairs. Take them at your own pace.",
  },
  {
    slug: 'everyday',
    label: 'Everyday',
    description: 'Apps, browsers, AI chatbots and asking what a company holds',
    intro:
      'Guides for the things you use every day, such as apps, web browsers and AI chatbots.',
  },
  {
    slug: 'family',
    label: 'Family',
    description: 'Helping a relative and sharing where you are',
    intro:
      'Guides for looking after privacy as a family, including helping an older relative and sharing locations.',
  },
] as const satisfies readonly Group[];

export type GroupSlug = (typeof groups)[number]['slug'];

export const groupSlugs = groups.map((g) => g.slug) as [GroupSlug, ...GroupSlug[]];

export function getGroup(slug: GroupSlug): Group {
  const group = groups.find((g) => g.slug === slug);
  if (!group) throw new Error(`Unknown group: ${slug}`);
  return group;
}
