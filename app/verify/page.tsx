"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Container, Button, Card, LoadingSpinner } from "@/components/ui";
import { motion, AnimatePresence } from "framer-motion";
import { Fingerprint } from "lucide-react";
import { sendAttendance, getCurrentDateTime, getDeviceInfo } from "@/services/attendance.service";
import { toast } from "sonner";

export default function VerifyPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [isSimulating, setIsSimulating] = useState(false);

  const handleTouchID = async () => {
    setIsSimulating(true);

    // Simulate fingerprint verification (1.5 seconds)
    await new Promise((resolve) => setTimeout(resolve, 1500));

    setIsSimulating(false);
    setIsLoading(true);

    try {
      const { date, time } = getCurrentDateTime();
      const deviceInfo = getDeviceInfo();

      const attendanceData = {
        nama: "Jovanka",
        tanggal: date,
        jam: time,
        status: "Hadir",
        device: deviceInfo,
      };

      const response = await sendAttendance(attendanceData);

      if (response.success) {
        toast.success("Absensi berhasil!", {
          description: `Waktu: ${time}`,
        });

        // Store the time for display on success page
        sessionStorage.setItem("attendanceTime", time);

        // Redirect to success page
        setTimeout(() => {
          router.push("/success");
        }, 500);
      } else {
        toast.error("Gagal melakukan absensi", {
          description: response.error || "Silakan coba lagi",
        });
        setIsLoading(false);
      }
    } catch (error) {
      console.error("Error:", error);
      toast.error("Terjadi kesalahan", {
        description: "Silakan coba lagi nanti",
      });
      setIsLoading(false);
    }
  };

  return (
    <Container>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <Card>
          <div className="space-y-8">
            {/* Header */}
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2 }}
              className="text-center space-y-2"
            >
              <h1 className="text-3xl font-bold">Verifikasi Kehadiran</h1>
              <p className="text-gray-400">
                Gunakan Touch ID untuk melakukan absensi
              </p>
            </motion.div>

            {/* Fingerprint Animation */}
            <AnimatePresence>
              {isSimulating ? (
                <motion.div
                  key="simulating"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  className="flex justify-center py-8"
                >
                  <div className="relative">
                    <motion.div
                      animate={{ scale: [1, 1.1, 1] }}
                      transition={{ duration: 1, repeat: Infinity }}
                    >
                      <Fingerprint className="w-16 h-16 text-white" />
                    </motion.div>
                    <motion.div
                      className="absolute inset-0 rounded-full border-2 border-white/30"
                      animate={{
                        scale: [1, 1.5],
                        opacity: [1, 0],
                      }}
                      transition={{
                        duration: 1,
                        repeat: Infinity,
                      }}
                    />
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="ready"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  className="flex justify-center py-8"
                >
                  <Fingerprint className="w-16 h-16 text-gray-400" />
                </motion.div>
              )}
            </AnimatePresence>

            {/* Status Text */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="text-center space-y-2"
            >
              {isSimulating && (
                <motion.p
                  animate={{ opacity: [0.5, 1, 0.5] }}
                  transition={{ duration: 1, repeat: Infinity }}
                  className="text-gray-400 text-sm"
                >
                  Scanning fingerprint...
                </motion.p>
              )}
              {isLoading && !isSimulating && (
                <div className="space-y-3">
                  <LoadingSpinner />
                  <p className="text-gray-400 text-sm">
                    Mengirim data absensi...
                  </p>
                </div>
              )}
            </motion.div>

            {/* Button */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <Button
                onClick={handleTouchID}
                disabled={isLoading || isSimulating}
                className="w-full text-lg"
              >
                {isLoading || isSimulating ? (
                  <span className="flex items-center justify-center gap-2">
                    <span className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin"></span>
                    Processing...
                  </span>
                ) : (
                  "Gunakan Touch ID"
                )}
              </Button>
            </motion.div>

            {/* Info */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="text-xs text-gray-500 text-center"
            >
              Sistem keamanan berlapis untuk melindungi identitas Anda
            </motion.p>
          </div>
        </Card>
      </motion.div>
    </Container>
  );
}
