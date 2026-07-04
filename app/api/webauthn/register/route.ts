import { NextResponse } from "next/server";
import {
  type AuthenticatorTransportFuture,
  generateRegistrationOptions,
  verifyRegistrationResponse,
} from "@simplewebauthn/server";
import {
  saveCredential,
  hasCredential,
} from "@/lib/webauthn-store";
import { saveChallenge, deleteChallenge, getChallenge } from "@/lib/webauthn-challenge";
import { getWebAuthnConfig } from "@/lib/webauthn-config";

const rpName = "AbsenX";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { origin, rpID } = getWebAuthnConfig(req);

    if (body.action === "start") {
      if (hasCredential(rpID)) {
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
        counter: credential.counter,
        rpID,
        transports: body.credential.response.transports as AuthenticatorTransportFuture[] | undefined,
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
