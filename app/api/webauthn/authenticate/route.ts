import { NextResponse } from "next/server";
import {
  generateAuthenticationOptions,
  verifyAuthenticationResponse,
} from "@simplewebauthn/server";
import { getCredential, updateCredentialCounter } from "@/lib/webauthn-store";
import { saveChallenge, deleteChallenge, getChallenge } from "@/lib/webauthn-challenge";
import { getWebAuthnConfig } from "@/lib/webauthn-config";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { origin, rpID } = getWebAuthnConfig(req);
    const credential = getCredential(rpID);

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
            transports: credential.transports || ["internal"],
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
          counter: credential.counter,
          transports: credential.transports || ["internal"],
        },
      });

      deleteChallenge();

      if (!verification.verified) {
        return NextResponse.json({
          success: false,
          message: "Verifikasi sidik jari gagal",
        });
      }

      updateCredentialCounter(verification.authenticationInfo.newCounter, rpID);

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
