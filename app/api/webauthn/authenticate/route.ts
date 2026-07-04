import { NextResponse } from "next/server";
import {
  generateAuthenticationOptions,
  verifyAuthenticationResponse,
} from "@simplewebauthn/server";
import { getCredential } from "@/lib/webauthn-store";
import { saveChallenge, deleteChallenge, getChallenge } from "@/lib/webauthn-challenge";

const rpID = process.env.VERCEL_URL || "localhost";
const origin = process.env.VERCEL_URL
  ? `https://${process.env.VERCEL_URL}`
  : "http://localhost:3000";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const credential = getCredential();

    if (!credential) {
      return NextResponse.json({
        success: false,
        message: "Belum ada sidik jari terdaftar. Daftarkan dulu.",
      });
    }

    if (body.action === "start") {
      const options = await generateAuthenticationOptions({
        rpID,
        userVerification: "required",
        allowCredentials: [
          {
            id: credential.id,
            transports: ["internal"],
          },
        ],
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

      const verification = await verifyAuthenticationResponse({
        response: body.assertion,
        expectedChallenge,
        expectedOrigin: origin,
        expectedRPID: rpID,
        credential: {
          id: credential.id,
          publicKey: Buffer.from(credential.publicKey, "base64url"),
          counter: 0,
          transports: ["internal"],
        },
      });

      deleteChallenge();

      if (!verification.verified) {
        return NextResponse.json({
          success: false,
          message: "Verifikasi sidik jari gagal",
        });
      }

      return NextResponse.json({
        success: true,
        message: "Sidik jari terverifikasi",
        verified: true,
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
