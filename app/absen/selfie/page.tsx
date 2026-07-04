"use client";

import { useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { SelfieCamera } from "@/components/selfie-camera";
import { sendAttendance, getCurrentDateTime, getDeviceInfo } from "@/services/attendance.service";

type Step = "camera" | "sending" | "done" | "error";

export default function SelfiePage() {
  const router = useRouter();
  const [step, setStep] = useState<Step>("camera");
  const [message, setMessage] = useState("");

  const handleCapture = useCallback(async (base64: string) => {
    setStep("sending");
    setMessage("Mengirim absensi...");

    const { date, time } = getCurrentDateTime();
    const device = getDeviceInfo();

    try {
      const result = await sendAttendance({
        nama: "Jovanka Wilyam",
        tanggal: date,
        jam: time,
        status: "Hadir",
        device,
        metode: "selfie",
        foto: base64,
      });

      if (result.success) {
        setStep("done");
        setTimeout(() => {
          router.push(`/success?metode=selfie&jam=${time}&tanggal=${date}`);
        }, 1000);
      } else {
        setStep("error");
        setMessage(result.message || "Gagal mengirim absensi");
      }
    } catch {
      setStep("error");
      setMessage("Terjadi kesalahan jaringan");
    }
  }, [router]);

  const handleRetry = useCallback(() => {
    setStep("camera");
    setMessage("");
  }, []);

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
          <div className="text-center mb-6">
            <h2 className="text-lg font-semibold">Selfie Absensi</h2>
            <p className="text-zinc-400 text-sm mt-1">Foto diri sebagai bukti kehadiran</p>
          </div>

          {step === "camera" && (
            <SelfieCamera onCapture={handleCapture} onRetry={handleRetry} />
          )}

          {step === "sending" && (
            <div className="text-center py-8">
              <div className="w-12 h-12 rounded-full border-2 border-zinc-700 border-t-white animate-spin mx-auto mb-4" />
              <p className="text-zinc-400 text-sm">{message}</p>
            </div>
          )}

          {step === "done" && (
            <div className="text-center py-8">
              <div className="w-16 h-16 rounded-full bg-green-500/10 flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <p className="text-green-400">Terkirim!</p>
            </div>
          )}

          {step === "error" && (
            <div className="text-center py-8">
              <div className="w-16 h-16 rounded-full bg-red-500/10 flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </div>
              <p className="text-red-400 text-sm mb-4">{message}</p>
              <button
                onClick={() => setStep("camera")}
                className="px-5 py-2.5 bg-zinc-800 text-white rounded-xl text-sm hover:bg-zinc-700 transition-colors"
              >
                Coba Lagi
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
