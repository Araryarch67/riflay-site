import { Invite } from "@/components/organisms/Invite";
import { Snackbar } from "@/components/molecules/Snackbar";
import { inviteMetadata } from "@/lib/invites";

export const metadata = inviteMetadata("listen");

export default function ListenInvitePage() {
  return (
    <main className="invite">
      <Invite kind="listen" />
      <Snackbar />
    </main>
  );
}
