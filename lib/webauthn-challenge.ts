import fs from "fs";
import path from "path";

const CHALLENGE_PATH = path.join(process.cwd(), ".webauthn-challenge.json");

export function saveChallenge(challenge: string): void {
  fs.writeFileSync(
    CHALLENGE_PATH,
    JSON.stringify({ challenge, createdAt: Date.now() }, null, 2),
    "utf-8"
  );
}

export function getChallenge(): string | null {
  try {
    if (fs.existsSync(CHALLENGE_PATH)) {
      const raw = fs.readFileSync(CHALLENGE_PATH, "utf-8");
      const data = JSON.parse(raw);
      if (Date.now() - data.createdAt > 120_000) {
        deleteChallenge();
        return null;
      }
      return data.challenge;
    }
  } catch {
    return null;
  }
  return null;
}

export function deleteChallenge(): void {
  if (fs.existsSync(CHALLENGE_PATH)) {
    fs.unlinkSync(CHALLENGE_PATH);
  }
}
