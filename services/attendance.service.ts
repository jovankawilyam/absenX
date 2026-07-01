import { AttendanceData, AttendanceResponse } from "@/types/attendance";

const GOOGLE_APPS_SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbzmjt3r8zHurjgEHQmF7Qry9IzNWEfORiLH0_806CX5su5Z9LAew66a7sSqzrak2Or_tg/exec";

export async function sendAttendance(
  data: AttendanceData
): Promise<AttendanceResponse> {
  try {
    const response = await fetch(GOOGLE_APPS_SCRIPT_URL, {
      method: "POST",
      mode: "no-cors",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    // Since we're using no-cors mode, we can't read response properly
    // But we'll assume success if no error is thrown
    return {
      success: true,
      message: "Attendance recorded successfully",
      timestamp: new Date().toISOString(),
    };
  } catch (error) {
    console.error("Error sending attendance:", error);
    return {
      success: false,
      error:
        error instanceof Error ? error.message : "Failed to send attendance",
    };
  }
}

export function getCurrentDateTime(): { date: string; time: string } {
  const now = new Date();
  const date = now.toISOString().split("T")[0]; // YYYY-MM-DD
  const time = now.toTimeString().split(" ")[0]; // HH:mm:ss

  return { date, time };
}

export function getDeviceInfo(): string {
  // Get device name from user agent
  const ua = navigator.userAgent;
  if (ua.includes("Mac")) return "MacBook";
  if (ua.includes("Windows")) return "Windows PC";
  if (ua.includes("iPhone")) return "iPhone";
  if (ua.includes("iPad")) return "iPad";
  if (ua.includes("Android")) return "Android";
  return "Device";
}
