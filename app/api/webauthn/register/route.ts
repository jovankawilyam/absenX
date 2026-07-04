import { NextResponse } from "next/server";
import {
  generateRegistrationOptions,
  verifyRegistrationResponse,
} from "@simplewebauthn/server";
import {
  saveCredential,
  hasCredential,
} from "@/lib/webauthn-store";
import { saveChallenge, deleteChallenge, getChallenge } from "@/lib/webauthn-challenge";

const rpName = "AbsenX";
const rpID = process.env.VERCEL_URL || "localhost";
const origin = process.env.VERCEL_URL
  ? `https://${process.env.VERCEL_URL}`
  : "http://localhost:3000";

export async function POST(req: Request) {
  try {
    const body = await req.json();

    if (body.action === "start") {
      if (hasCredential()) {
        return NextResponse.json({
          success: false,
          message: "Sidik jari sudah terdaftar",
        });
      }

      const options = await generateRegistrationOptions({
        rpName,
        rpID,
        userName: "User",
        userDisplayName: "User AbsenX",
        attestationType: "none",
        authenticatorSelection: {
          authenticatorAttachment: "platform",
          residentKey: "preferred",
          userVerification: "required",
        },
      });

      saveChallenge(options.challenge);

      return NextResponse.json({ success: true, options });
    }

    if (body.action === "verify") {
      const expectedChallenge = getChallenge();
      if (!expectedChallenge) {
        return NextResponse.json({
          success: false,
          message: "Challenge tidak valid atau kadaluarsa",
        });
      }

      const verification = await verifyRegistrationResponse({
        response: body.credential,
        expectedChallenge,
        expectedOrigin: origin,
        expectedRPID: rpID,
      });

      deleteChallenge();

      if (!verification.verified || !verification.registrationInfo) {
        return NextResponse.json({
          success: false,
          message: "Verifikasi sidik jari gagal",
        });
      }

      const { credential } = verification.registrationInfo;

      saveCredential({
        id: credential.id,
        publicKey: Buffer.from(credential.publicKey).toString("base64url"),
        algorithm: -7,
      });

      return NextResponse.json({
        success: true,
        message: "Sidik jari berhasil didaftarkan",
      });
    }

    return NextResponse.json({
      success: false,
      message: "Action tidak dikenal",
    });
  } catch (err) {
    return NextResponse.json({
      success: false,
      message: err instanceof Error ? err.message : "Terjadi kesalahan",
    });
  }
}
