import { NextRequest, NextResponse } from "next/server";
import { APPS_SCRIPT_URL } from "@/lib/constants";

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const params = new URLSearchParams(searchParams);
    params.set("action", params.get("action") || "list");

    const url = `${APPS_SCRIPT_URL}?${params.toString()}`;
    const response = await fetch(url, { redirect: "follow" });
    const data = await response.json();
    return NextResponse.json(data);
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
