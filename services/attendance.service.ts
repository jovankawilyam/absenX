import { AttendanceData, AttendanceResponse } from "@/types/attendance";
import { TIMEZONE } from "@/lib/constants";

export async function sendAttendance(
  data: AttendanceData
): Promise<AttendanceResponse> {
  try {
    // POST via proxy Next.js (aman dari redirect & CORS)
    const response = await fetch("/api/absen/send", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    return await response.json();
  } catch (error) {
    return {
      success: false,
      message:
        error instanceof Error ? error.message : "Gagal mengirim absensi",
    };
  }
}

export async function getAttendanceList(params?: {
  bulan?: string;
  tanggal?: string;
  limit?: number;
  offset?: number;
}): Promise<AttendanceResponse> {
  try {
    const searchParams = new URLSearchParams();
    searchParams.set("action", "list");
    if (params?.bulan) searchParams.set("bulan", params.bulan);
    if (params?.tanggal) searchParams.set("tanggal", params.tanggal);
    if (params?.limit) searchParams.set("limit", String(params.limit));
    if (params?.offset) searchParams.set("offset", String(params.offset));

    // GET via proxy Next.js (aman dari redirect)
    const response = await fetch(`/api/absen?${searchParams.toString()}`);
    return await response.json();
  } catch (error) {
    return {
      success: false,
      error:
        error instanceof Error ? error.message : "Gagal mengambil data",
    };
  }
}

export function getCurrentDateTime(): { date: string; time: string } {
  const now = new Date();
  const formatter = new Intl.DateTimeFormat("id-ID", {
    timeZone: TIMEZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  });

  const parts = formatter.formatToParts(now);
  const get = (type: string) => parts.find((p) => p.type === type)?.value || "";

  const date = `${get("year")}-${get("month")}-${get("day")}`;
  const time = `${get("hour")}:${get("minute")}:${get("second")}`;

  return { date, time };
}

export function getDeviceInfo(): string {
  const ua = navigator.userAgent;
  if (ua.includes("iPhone") || ua.includes("iPad")) return "iPhone";
  if (ua.includes("Mac")) return "MacBook Pro";
  if (ua.includes("Windows")) {
    if (ua.includes("ARM")) return "Windows ARM";
    return "Windows PC";
  }
  if (ua.includes("Android")) return "Android";
  if (ua.includes("Linux")) return "Linux";
  return "Unknown Device";
}
