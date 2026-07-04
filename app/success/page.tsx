"use client";

import { Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Fingerprint, ScanFace, Camera, CheckCircle } from "lucide-react";

function SuccessContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const metode = searchParams.get("metode") || "fingerprint";
  const jam = searchParams.get("jam") || "-";
  const tanggal = searchParams.get("tanggal") || "-";

  const metodeConfig = {
    fingerprint: { icon: Fingerprint, label: "Sidik Jari", color: "text-blue-400" },
    face: { icon: ScanFace, label: "Face ID", color: "text-purple-400" },
    selfie: { icon: Camera, label: "Selfie", color: "text-emerald-400" },
  };

  const config = metodeConfig[metode as keyof typeof metodeConfig] || metodeConfig.fingerprint;
  const Icon = config.icon;

  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center p-4">
      <div className="w-full max-w-sm text-center">
        <div className="bg-zinc-900 rounded-2xl p-8 border border-zinc-800">
          <div className="w-20 h-20 rounded-full bg-green-500/10 flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="w-10 h-10 text-green-400" />
          </div>

          <h1 className="text-2xl font-bold mb-2">Absensi Berhasil!</h1>
          <p className="text-zinc-400 text-sm mb-6">
            Kehadiran Anda telah tercatat
          </p>

          <div className="bg-black/50 rounded-xl p-4 space-y-3 mb-6">
            <div className="flex items-center justify-between text-sm">
              <span className="text-zinc-500">Metode</span>
              <span className="flex items-center gap-1.5">
                <Icon className={`w-4 h-4 ${config.color}`} />
                <span>{config.label}</span>
              </span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-zinc-500">Tanggal</span>
              <span>{tanggal}</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-zinc-500">Jam</span>
              <span>{jam}</span>
            </div>
          </div>

          <div className="space-y-2">
            <button
              onClick={() => router.push("/")}
              className="w-full px-6 py-3 bg-white text-black rounded-xl font-semibold hover:bg-gray-100 transition-all"
            >
              Kembali ke Beranda
            </button>
            <button
              onClick={() => router.push("/history")}
              className="w-full px-6 py-3 bg-zinc-800 text-white rounded-xl font-semibold hover:bg-zinc-700 transition-all"
            >
              Lihat Riwayat
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function SuccessPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="w-8 h-8 rounded-full border-2 border-zinc-700 border-t-white animate-spin" />
      </div>
    }>
      <SuccessContent />
    </Suspense>
  );
}
