"use client";

import { useRouter } from "next/navigation";
import { Fingerprint, ScanFace, Camera } from "lucide-react";
import { MethodCard } from "@/components/method-card";

export default function HomePage() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-10">
          <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
              <circle cx="12" cy="9" r="2.5" />
            </svg>
          </div>
          <h1 className="text-3xl font-bold tracking-tight">AbsenX</h1>
          <p className="text-zinc-400 mt-2 text-sm">
            Pilih metode absensi
          </p>
        </div>

        <div className="space-y-3">
          <MethodCard
            icon={Fingerprint}
            title="Sidik Jari"
            description="Gunakan Touch ID / fingerprint"
            onClick={() => router.push("/absen/biometric?method=fingerprint")}
          />
          <MethodCard
            icon={ScanFace}
            title="Face ID"
            description="Gunakan Face ID / face unlock"
            onClick={() => router.push("/absen/biometric?method=face")}
          />
          <MethodCard
            icon={Camera}
            title="Selfie"
            description="Foto diri sebagai bukti absensi"
            onClick={() => router.push("/absen/selfie")}
          />
        </div>

        <div className="mt-8 text-center">
          <button
            onClick={() => router.push("/history")}
            className="text-sm text-zinc-500 hover:text-zinc-300 transition-colors"
          >
            Lihat Riwayat Absensi
          </button>
        </div>
      </div>
    </div>
  );
}
