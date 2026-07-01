"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Container, Button, Card } from "@/components/ui";
import { motion } from "framer-motion";
import { Check } from "lucide-react";

export default function SuccessPage() {
  const [attendanceTime, setAttendanceTime] = useState<string>("");

  useEffect(() => {
    const time = sessionStorage.getItem("attendanceTime");
    if (time) {
      setAttendanceTime(time);
    }
  }, []);

  return (
    <Container>
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
      >
        <Card>
          <div className="space-y-6 text-center">
            {/* Success Icon */}
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{
                delay: 0.2,
                type: "spring",
                stiffness: 200,
                damping: 15,
              }}
              className="flex justify-center"
            >
              <motion.div
                animate={{
                  boxShadow: [
                    "0 0 0 0 rgba(34, 197, 94, 0.7)",
                    "0 0 0 20px rgba(34, 197, 94, 0)",
                  ],
                }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="relative w-24 h-24 bg-green-500 rounded-full flex items-center justify-center"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.4, duration: 0.3 }}
                >
                  <Check className="w-12 h-12 text-white" strokeWidth={3} />
                </motion.div>
              </motion.div>
            </motion.div>

            {/* Success Message */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="space-y-2"
            >
              <h1 className="text-3xl font-bold">Absensi Berhasil</h1>
              <p className="text-gray-400">Kehadiran Anda telah tercatat</p>
            </motion.div>

            {/* Time Display */}
            {attendanceTime && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="bg-zinc-800 rounded-xl p-4 space-y-1"
              >
                <p className="text-gray-400 text-sm">Waktu Absensi</p>
                <p className="text-2xl font-mono font-bold">{attendanceTime}</p>
              </motion.div>
            )}

            {/* Details */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="space-y-2 text-sm text-gray-400"
            >
              <p>✓ Data disimpan di server</p>
              <p>✓ Verifikasi berhasil</p>
              <p>✓ Status: Hadir</p>
            </motion.div>

            {/* Back Button */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="pt-4"
            >
              <Link href="/" className="block">
                <Button variant="secondary" className="w-full">
                  Kembali ke Home
                </Button>
              </Link>
            </motion.div>
          </div>
        </Card>
      </motion.div>
    </Container>
  );
}
