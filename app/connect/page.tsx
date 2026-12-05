import { Invite } from "@/components/organisms/Invite";
import { Snackbar } from "@/components/molecules/Snackbar";
import { inviteMetadata } from "@/lib/invites";

export const metadata = inviteMetadata("connect");

export default function ConnectInvitePage() {
  return (
    <main className="invite">
      <Invite kind="connect" />
      <Snackbar />
    </main>
  );
}
