import fs from "fs";
import path from "path";
import { AttendanceData, AttendanceRecord } from "@/types/attendance";

const STORE_PATH = path.join(process.cwd(), ".attendance-records.json");

function readRecords(): AttendanceRecord[] {
  try {
    if (!fs.existsSync(STORE_PATH)) return [];
    const raw = fs.readFileSync(STORE_PATH, "utf-8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeRecords(records: AttendanceRecord[]): void {
  fs.writeFileSync(STORE_PATH, JSON.stringify(records, null, 2), "utf-8");
}

export function saveLocalAttendance(data: AttendanceData): AttendanceRecord {
  const records = readRecords();
  const record: AttendanceRecord = {
    no: records.length + 1,
    nama: data.nama,
    tanggal: data.tanggal,
    jam: data.jam,
    status: data.status,
    device: data.device,
    metode: data.metode,
    timestamp: new Date().toISOString(),
    foto: data.foto,
  };

  writeRecords([...records, record]);
  return record;
}

export function getLocalAttendance(params?: {
  bulan?: string;
  tanggal?: string;
  limit?: number;
  offset?: number;
}): AttendanceRecord[] {
  const offset = Math.max(params?.offset ?? 0, 0);
  const limit = Math.max(params?.limit ?? 0, 0);
  const filtered = readRecords().filter((record) => {
    if (params?.tanggal && record.tanggal !== params.tanggal) return false;
    if (params?.bulan && !record.tanggal.startsWith(params.bulan)) return false;
    return true;
  });

  if (!limit) return filtered.slice(offset);
  return filtered.slice(offset, offset + limit);
}
