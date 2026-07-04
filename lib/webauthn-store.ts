import fs from "fs";
import path from "path";

const STORE_PATH = path.join(process.cwd(), ".webauthn-credential.json");

interface StoredCredential {
  id: string;
  publicKey: string;
  algorithm: number;
}

export function saveCredential(cred: StoredCredential): void {
  fs.writeFileSync(STORE_PATH, JSON.stringify(cred, null, 2), "utf-8");
}

export function getCredential(): StoredCredential | null {
  try {
    if (fs.existsSync(STORE_PATH)) {
      const raw = fs.readFileSync(STORE_PATH, "utf-8");
      return JSON.parse(raw);
    }
  } catch {
    return null;
  }
  return null;
}

export function hasCredential(): boolean {
  return fs.existsSync(STORE_PATH);
}

export function deleteCredential(): void {
  if (fs.existsSync(STORE_PATH)) {
    fs.unlinkSync(STORE_PATH);
  }
}
