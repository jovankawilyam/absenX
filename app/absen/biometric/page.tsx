"use client";

import { Suspense, useState, useCallback, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowLeft, Fingerprint, ScanFace } from "lucide-react";
import { FingerprintAnimation } from "@/components/fingerprint-animation";
import { authenticateBiometric, registerBiometric } from "@/services/webauthn.service";
import { sendAttendance, getCurrentDateTime, getDeviceInfo } from "@/services/attendance.service";

type ScanStatus = "idle" | "scanning" | "success" | "error";

function BiometricContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const method = searchParams.get("method") || "fingerprint";
  const isFace = method === "face";

  const [status, setStatus] = useState<ScanStatus>("idle");
  const [message, setMessage] = useState("");
  const [isRegistered, setIsRegistered] = useState(true);
  const [checkingRegistration, setCheckingRegistration] = useState(true);

  useEffect(() => {
    let cancelled = false;

    async function checkRegistration() {
      setCheckingRegistration(true);
      try {
        const res = await fetch("/api/webauthn/authenticate", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ action: "start" }),
        });
        const data = await res.json();
        if (!cancelled) setIsRegistered(data.success);
      } catch {
        if (!cancelled) setIsRegistered(false);
      }
      if (!cancelled) setCheckingRegistration(false);
    }

    checkRegistration();
    return () => { cancelled = true; };
  }, []);

  const handleScan = useCallback(async () => {
    setStatus("scanning");
    setMessage("");

    const result = isRegistered
      ? await authenticateBiometric()
      : await registerBiometric();

    if (result.success) {
      setStatus("success");
      setMessage(isRegistered ? "Berhasil!" : "Biometric terdaftar!");

      const { date, time } = getCurrentDateTime();
      const device = getDeviceInfo();

      const absenResult = await sendAttendance({
        nama: "Jovanka Wilyam",
        tanggal: date,
        jam: time,
        status: "Hadir",
        device,
        metode: isFace ? "face" : "fingerprint",
      });

      if (!absenResult.success) {
        setStatus("error");
        setMessage(absenResult.message || "Gagal mencatat absensi");
        setTimeout(() => setStatus("idle"), 2000);
        return;
      }

      setTimeout(() => {
        router.push(`/success?metode=${method}&jam=${time}&tanggal=${date}`);
      }, 1500);
    } else {
      setStatus("error");
      setMessage(result.message);
      setTimeout(() => setStatus("idle"), 2000);
    }
  }, [isRegistered, isFace, method, router]);

  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center p-4">
      <div className="w-full max-w-sm">
        <button
          onClick={() => router.push("/")}
          className="flex items-center gap-2 text-zinc-500 hover:text-zinc-300 transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          <span className="text-sm">Kembali</span>
        </button>

        <div className="bg-zinc-900 rounded-2xl p-8 border border-zinc-800">
          <div className="text-center">
            <FingerprintAnimation status={status} />

            {checkingRegistration ? (
              <div className="mt-6">
                <p className="text-zinc-400 text-sm">Memeriksa...</p>
              </div>
            ) : (
              <div className="mt-6 space-y-3">
                <div className="flex items-center justify-center gap-2">
                  {isFace ? (
                    <ScanFace className="w-5 h-5 text-purple-400" />
                  ) : (
                    <Fingerprint className="w-5 h-5 text-blue-400" />
                  )}
                  <h2 className="text-lg font-semibold">
                    {isFace ? "Face ID" : "Sidik Jari"}
                  </h2>
                </div>

                {!isRegistered && (
                  <p className="text-amber-400 text-xs">
                    Belum terdaftar. Scan pertama akan mendaftarkan biometric Anda.
                  </p>
                )}

                {message && (
                  <p className={`text-sm ${status === "error" ? "text-red-400" : "text-green-400"}`}>
                    {message}
                  </p>
                )}
              </div>
            )}

            {(status === "idle" || status === "error") && !checkingRegistration && (
              <button
                onClick={handleScan}
                className="mt-6 w-full px-6 py-3 bg-white text-black rounded-xl font-semibold hover:bg-gray-100 transition-all active:scale-[0.98]"
              >
                {isRegistered ? "Scan Sekarang" : "Daftarkan Biometric"}
              </button>
            )}

            {status === "scanning" && (
              <p className="mt-4 text-blue-400 text-sm animate-pulse">
                {isFace ? "Pindai wajah..." : "Tempelkan jari..."}
              </p>
            )}
          </div>
        </div>

        <p className="text-center text-zinc-600 text-xs mt-4">
          Browser akan menampilkan dialog biometric perangkat Anda
        </p>
      </div>
    </div>
  );
}

export default function BiometricPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="w-8 h-8 rounded-full border-2 border-zinc-700 border-t-white animate-spin" />
      </div>
    }>
      <BiometricContent />
    </Suspense>
  );
}
