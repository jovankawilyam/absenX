import {
  startRegistration,
  startAuthentication,
} from "@simplewebauthn/browser";

export async function registerBiometric(): Promise<{ success: boolean; message: string }> {
  try {
    if (!window.PublicKeyCredential) {
      return {
        success: false,
        message: "Browser atau perangkat ini belum mendukung biometric.",
      };
    }

    const startRes = await fetch("/api/webauthn/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "start" }),
    });

    const startData = await startRes.json();
    if (!startData.success) {
      return { success: false, message: startData.message };
    }

    const credential = await startRegistration({ optionsJSON: startData.options });

    const verifyRes = await fetch("/api/webauthn/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "verify", credential }),
    });

    const verifyData = await verifyRes.json();
    return { success: verifyData.success, message: verifyData.message };
  } catch (err) {
    if (err instanceof Error && err.name === "NotAllowedError") {
      return { success: false, message: "Pemindaian dibatalkan" };
    }
    return {
      success: false,
      message: err instanceof Error ? err.message : "Gagal mendaftarkan sidik jari",
    };
  }
}

export async function authenticateBiometric(): Promise<{ success: boolean; message: string }> {
  try {
    if (!window.PublicKeyCredential) {
      return {
        success: false,
        message: "Browser atau perangkat ini belum mendukung biometric.",
      };
    }

    const startRes = await fetch("/api/webauthn/authenticate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "start" }),
    });

    const startData = await startRes.json();
    if (!startData.success) {
      return { success: false, message: startData.message };
    }

    const assertion = await startAuthentication({ optionsJSON: startData.options });

    const verifyRes = await fetch("/api/webauthn/authenticate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "verify", assertion }),
    });

    const verifyData = await verifyRes.json();
    return { success: verifyData.success, message: verifyData.message };
  } catch (err) {
    if (err instanceof Error && err.name === "NotAllowedError") {
      return { success: false, message: "Pemindaian dibatalkan" };
    }
    return {
      success: false,
      message: err instanceof Error ? err.message : "Gagal verifikasi sidik jari",
    };
  }
}
