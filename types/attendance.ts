export interface AttendanceData {
  nama: string;
  tanggal: string; // YYYY-MM-DD
  jam: string; // HH:mm:ss
  status: string;
  device: string;
}

export interface AttendanceResponse {
  success: boolean;
  message?: string;
  timestamp?: string;
  error?: string;
}
