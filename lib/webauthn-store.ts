import fs from "fs";
import path from "path";
import type { AuthenticatorTransportFuture } from "@simplewebauthn/server";

const STORE_PATH = path.join(process.cwd(), ".webauthn-credential.json");

interface StoredCredential {
  id: string;
  publicKey: string;
  counter: number;
  rpID?: string;
  transports?: AuthenticatorTransportFuture[];
}

export function saveCredential(cred: StoredCredential): void {
  fs.writeFileSync(STORE_PATH, JSON.stringify(cred, null, 2), "utf-8");
}

export function getCredential(rpID?: string): StoredCredential | null {
  try {
    if (fs.existsSync(STORE_PATH)) {
      const raw = fs.readFileSync(STORE_PATH, "utf-8");
      const credential = JSON.parse(raw) as StoredCredential & { algorithm?: number };
      const credentialRPID = credential.rpID || "localhost";
      if (rpID && credentialRPID !== rpID) return null;
      return {
        id: credential.id,
        publicKey: credential.publicKey,
        counter: credential.counter ?? 0,
        rpID: credentialRPID,
        transports: credential.transports,
      };
    }
  } catch {
    return null;
  }
  return null;
}

export function hasCredential(rpID?: string): boolean {
  return Boolean(getCredential(rpID));
}

export function updateCredentialCounter(counter: number, rpID: string): void {
  const credential = getCredential(rpID);
  if (!credential) return;
  saveCredential({ ...credential, counter });
}

export function deleteCredential(): void {
  if (fs.existsSync(STORE_PATH)) {
    fs.unlinkSync(STORE_PATH);
  }
}
