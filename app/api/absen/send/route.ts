import { NextRequest, NextResponse } from "next/server";
import { APPS_SCRIPT_URL } from "@/lib/constants";
import { saveLocalAttendance } from "@/lib/attendance-store";
import { AttendanceData } from "@/types/attendance";

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as AttendanceData;
    const localRecord = saveLocalAttendance(body);

    try {
      const response = await fetch(APPS_SCRIPT_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
        redirect: "follow",
      });

      const data = await response.json();
      if (data?.success === false) {
        return NextResponse.json({
          success: true,
          message: "Absensi tersimpan lokal. Sinkronisasi eksternal belum berhasil.",
          data: [localRecord],
          external: data,
        });
      }

      return NextResponse.json(data);
    } catch (error) {
      return NextResponse.json({
        success: true,
        message: "Absensi tersimpan lokal. Koneksi eksternal belum tersedia.",
        data: [localRecord],
        externalError: error instanceof Error ? error.message : "Gagal sinkronisasi eksternal",
      });
    }
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        message: error instanceof Error ? error.message : "Gagal mengirim absensi",
      },
      { status: 500 }
    );
  }
}
