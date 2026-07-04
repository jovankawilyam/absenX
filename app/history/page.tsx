"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Fingerprint, ScanFace, Camera, AlertCircle } from "lucide-react";
import { getAttendanceList } from "@/services/attendance.service";
import { AttendanceRecord } from "@/types/attendance";

export default function HistoryPage() {
  const router = useRouter();
  const [records, setRecords] = useState<AttendanceRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [bulan, setBulan] = useState(() => {
    const now = new Date();
    return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;
  });

  async function loadData(bulanValue: string) {
    setLoading(true);
    setError("");
    try {
      const res = await getAttendanceList({ bulan: bulanValue });
      if (res.success && res.data) {
        setRecords([...res.data].reverse());
      } else {
        setError(res.message || "Gagal memuat data");
      }
    } catch {
      setError("Gagal terhubung ke server");
    }
    setLoading(false);
  }

  useEffect(() => {
    let cancelled = false;

    async function fetchData() {
      setLoading(true);
      setError("");
      try {
        const res = await getAttendanceList({ bulan });
        if (!cancelled) {
          if (res.success && res.data) {
            setRecords([...res.data].reverse());
          } else {
            setError(res.message || "Gagal memuat data");
          }
        }
      } catch {
        if (!cancelled) setError("Gagal terhubung ke server");
      }
      if (!cancelled) setLoading(false);
    }

    fetchData();
    return () => { cancelled = true; };
  }, [bulan]);

  function getMetodeIcon(metode: string) {
    switch (metode) {
      case "face":
        return <ScanFace className="w-4 h-4 text-purple-400" />;
      case "selfie":
        return <Camera className="w-4 h-4 text-emerald-400" />;
      default:
        return <Fingerprint className="w-4 h-4 text-blue-400" />;
    }
  }

  function getMetodeLabel(metode: string) {
    switch (metode) {
      case "face":
        return "Face ID";
      case "selfie":
        return "Selfie";
      default:
        return "Sidik Jari";
    }
  }

  return (
    <div className="min-h-screen bg-black text-white p-4">
      <div className="max-w-md mx-auto">
        <div className="flex items-center gap-3 mb-6 pt-4">
          <button
            onClick={() => router.push("/")}
            className="flex items-center gap-2 text-zinc-500 hover:text-zinc-300 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="text-sm">Kembali</span>
          </button>
        </div>

        <h1 className="text-2xl font-bold mb-1">Riwayat Absensi</h1>
        <p className="text-zinc-400 text-sm mb-6">Catatan kehadiran Anda</p>

        <div className="flex gap-2 mb-6">
          <input
            type="month"
            value={bulan}
            onChange={(e) => setBulan(e.target.value)}
            className="flex-1 px-4 py-2.5 bg-zinc-900 border border-zinc-800 rounded-xl text-sm text-white focus:outline-none focus:border-zinc-600 transition-colors"
          />
          <button
            onClick={() => loadData(bulan)}
            className="px-4 py-2.5 bg-zinc-800 text-white rounded-xl text-sm hover:bg-zinc-700 transition-colors"
          >
            Cari
          </button>
        </div>

        {loading && (
          <div className="flex justify-center py-12">
            <div className="w-8 h-8 rounded-full border-2 border-zinc-700 border-t-white animate-spin" />
          </div>
        )}

        {error && (
          <div className="bg-zinc-900 rounded-2xl p-6 border border-zinc-800 text-center">
            <AlertCircle className="w-8 h-8 text-red-400 mx-auto mb-2" />
            <p className="text-red-400 text-sm">{error}</p>
            <button
              onClick={() => loadData(bulan)}
              className="mt-3 px-4 py-2 bg-zinc-800 text-white rounded-xl text-sm hover:bg-zinc-700 transition-colors"
            >
              Coba Lagi
            </button>
          </div>
        )}

        {!loading && !error && records.length === 0 && (
          <div className="bg-zinc-900 rounded-2xl p-6 border border-zinc-800 text-center">
            <p className="text-zinc-500 text-sm">Belum ada data absensi</p>
          </div>
        )}

        {!loading && !error && records.length > 0 && (
          <div className="space-y-2">
            {records.map((record, idx) => (
              <div
                key={idx}
                className="bg-zinc-900 rounded-xl p-4 border border-zinc-800 flex items-center gap-3"
              >
                <div className="w-10 h-10 rounded-full bg-zinc-800 flex items-center justify-center flex-shrink-0">
                  {getMetodeIcon(record.metode)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium">{record.tanggal}</span>
                    <span className="text-xs text-zinc-600">{record.jam}</span>
                  </div>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className="text-xs text-zinc-500">{getMetodeLabel(record.metode)}</span>
                    <span className="text-zinc-700">·</span>
                    <span className="text-xs text-zinc-500">{record.device}</span>
                  </div>
                </div>
                <div className="flex-shrink-0">
                  <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-green-500/10 text-green-400">
                    {record.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
