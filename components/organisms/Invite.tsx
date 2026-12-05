"use client";

import { useEffect, useState } from "react";
import { Icon } from "@/components/atoms/Icon";
import { CopySnippet } from "@/components/molecules/CopySnippet";
import { LATEST_RELEASE } from "@/lib/site";
import { INVITES, type InviteKind } from "@/lib/invites";

// As the app's lanCodeAlphabet (lib/services/listen_together/lan.dart): no 0/O, 1/I. Internet codes are 10
// characters; Listen together on the same Wi-Fi uses 6.
const ALPHABET = "[ABCDEFGHJKLMNPQRSTUVWXYZ23456789]";
const INTERNET = new RegExp(`^${ALPHABET}{10}$`);
const WIFI = new RegExp(`^${ALPHABET}{6}$`);

/** The code in a link's "#", upper case without spaces or hyphens; null when it isn't one for [kind]. */
export function inviteCodeFromHash(kind: InviteKind, hash: string): string | null {
  let raw = hash.replace(/^#/, "");
  try {
    raw = decodeURIComponent(raw);
  } catch {
    return null; // a cut-off "%" escape
  }
  const code = raw.replace(/[\s-]/g, "").toUpperCase();
  if (INTERNET.test(code)) return code;
  return kind === "listen" && WIFI.test(code) ? code : null;
}

/** An invite: opens its code in Riflay (riflay://<kind>?code=...), or shows where to get Riflay and the code. */
export function Invite({ kind }: { kind: InviteKind }) {
  const invite = INVITES[kind];
  // undefined until the hash is read in the browser; the server renders the page without a code.
  const [code, setCode] = useState<string | null | undefined>(undefined);
  // riflay:// opens the app on Android, Windows and Linux; Apple devices don't know it yet, so they use the code.
  const [apple, setApple] = useState(false);

  useEffect(() => {
    const read = () => setCode(inviteCodeFromHash(kind, window.location.hash));
    read();
    setApple(/iPhone|iPad|iPod|Macintosh/.test(navigator.userAgent));
    window.addEventListener("hashchange", read);
    return () => window.removeEventListener("hashchange", read);
  }, [kind]);

  const formatted = code && code.length === 10 ? `${code.slice(0, 5)}-${code.slice(5)}` : (code ?? "");

  return (
    <div className="invite__card">
      <a className="invite__logo" href="/" aria-label="Riflay home">
        <img src="/icon/riflay-round.svg" alt="" width={56} height={56} />
      </a>
      <h1 className="invite__title">{code === null ? "This link isn't complete" : invite.title}</h1>
      <p className="invite__text">
        {code === null ? `Ask for the link again, or type the code in Riflay under ${invite.where}.` : invite.text}
      </p>
      {code && (
        <>
          {code.length === 6 && <p className="invite__hint">This code only works on the same Wi-Fi as the host.</p>}
          <div className="invite__actions">
            {!apple && (
              <a className="btn btn--filled btn--xl" href={`riflay://${kind}?code=${code}`}>
                <Icon name={invite.icon} />
                Open in Riflay
              </a>
            )}
            <a className="btn btn--outlined btn--xl" href={LATEST_RELEASE}>
              <Icon name="download" />
              Download Riflay
            </a>
          </div>
          <p className="invite__hint">
            {apple
              ? `Open Riflay and enter this code under ${invite.where}:`
              : `No Riflay yet? Install it, then enter this code under ${invite.where}:`}
          </p>
          <CopySnippet code={formatted} label={invite.codeLabel} />
        </>
      )}
    </div>
  );
}
