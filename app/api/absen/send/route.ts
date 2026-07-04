import { NextRequest, NextResponse } from "next/server";
import { APPS_SCRIPT_URL } from "@/lib/constants";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const response = await fetch(APPS_SCRIPT_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
      redirect: "follow",
    });

    const data = await response.json();
    return NextResponse.json(data);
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
