import type { Metadata } from "next";

/** The app's invite kinds (lib/services/web_invites.dart): each is a page here and a riflay:// link. */
export type InviteKind = "blend" | "listen" | "connect";

export const INVITES: Record<
  InviteKind,
  { title: string; text: string; where: string; codeLabel: string; icon: string; shareTitle: string; share: string }
> = {
  blend: {
    title: "You're invited to a Blend",
    text: "Your music and your friend's, mixed into one playlist that changes every day. The code works once, so open it soon.",
    where: "Library, Blend Playlist",
    codeLabel: "Blend code",
    icon: "merge",
    shareTitle: "Join my Blend on Riflay",
    share: "Mix your music with a friend's into one playlist that changes every day.",
  },
  listen: {
    title: "Listen together",
    text: "Hear the same song at the same moment, wherever you both are. Your friend can let you add songs to the queue too.",
    where: "Listen together",
    codeLabel: "Session code",
    icon: "group",
    shareTitle: "Listen with me on Riflay",
    share: "Join my session and hear the same song at the same moment.",
  },
  connect: {
    title: "Pair a remote",
    text: "Open this on the phone or computer you want to control Riflay from. The code works for a few minutes.",
    where: "Settings, Riflay Connect",
    codeLabel: "Pairing code",
    icon: "devices",
    shareTitle: "Pair with Riflay Connect",
    share: "Control Riflay on one device from another.",
  },
};

/** An invite page's metadata. The code is after the "#": it never reaches this server (or its logs), so the page is
 * the same for every invite, and kept out of search results. */
export function inviteMetadata(kind: InviteKind): Metadata {
  const { shareTitle: title, share: description } = INVITES[kind];
  return {
    title,
    description,
    alternates: { canonical: `/${kind}` },
    robots: { index: false, follow: true },
    openGraph: { title, description, url: `/${kind}` },
    twitter: { title, description },
  };
}
