import { Invite } from "@/components/organisms/Invite";
import { Snackbar } from "@/components/molecules/Snackbar";
import { inviteMetadata } from "@/lib/invites";

export const metadata = inviteMetadata("blend");

export default function BlendInvitePage() {
  return (
    <main className="invite">
      <Invite kind="blend" />
      <Snackbar />
    </main>
  );
}
