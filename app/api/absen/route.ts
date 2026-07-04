import { NextRequest, NextResponse } from "next/server";
import { APPS_SCRIPT_URL } from "@/lib/constants";
import { getLocalAttendance } from "@/lib/attendance-store";
import { AttendanceRecord } from "@/types/attendance";

function mergeRecords(externalRecords: AttendanceRecord[], localRecords: AttendanceRecord[]) {
  const seen = new Set<string>();
  const merged: AttendanceRecord[] = [];

  for (const record of [...externalRecords, ...localRecords]) {
    const key = `${record.tanggal}|${record.jam}|${record.metode}|${record.device}`;
    if (seen.has(key)) continue;
    seen.add(key);
    merged.push(record);
  }

  return merged;
}

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const params = new URLSearchParams(searchParams);
    params.set("action", params.get("action") || "list");

    const url = `${APPS_SCRIPT_URL}?${params.toString()}`;
    const localData = getLocalAttendance({
      bulan: searchParams.get("bulan") || undefined,
      tanggal: searchParams.get("tanggal") || undefined,
      limit: Number(searchParams.get("limit")) || undefined,
      offset: Number(searchParams.get("offset")) || undefined,
    });

    try {
      const response = await fetch(url, { redirect: "follow" });
      const data = await response.json();
      if (data?.success !== false) {
        const externalData = Array.isArray(data?.data) ? data.data : [];
        const mergedData = mergeRecords(externalData, localData);
        return NextResponse.json({
          ...data,
          data: mergedData,
          total: mergedData.length,
        });
      }
    } catch {
      // Fall back to the local JSON store below.
    }

    return NextResponse.json({
      success: true,
      data: localData,
      total: localData.length,
      message: "Menampilkan data lokal.",
    });
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        message: error instanceof Error ? error.message : "Gagal mengambil data absensi",
      },
      { status: 500 }
    );
  }
}
