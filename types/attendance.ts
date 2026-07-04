export type MetodeAbsen = "fingerprint" | "face" | "selfie";

export interface AttendanceData {
  nama: string;
  tanggal: string;
  jam: string;
  status: string;
  device: string;
  metode: MetodeAbsen;
  foto?: string;
}

export interface AttendanceRecord {
  no: number;
  nama: string;
  tanggal: string;
  jam: string;
  status: string;
  device: string;
  metode: string;
  timestamp: string;
  foto?: string;
}

export interface AttendanceResponse {
  success: boolean;
  message?: string;
  data?: AttendanceRecord[];
  total?: number;
  error?: string;
  timestamp?: string;
}
