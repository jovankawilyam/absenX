"use client";

import React from "react";
import Link from "next/link";
import { Container, Button, Card } from "@/components/ui";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <Container>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <Card>
          <div className="text-center space-y-6">
            {/* Logo/Title Section */}
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="space-y-2"
            >
              <h1 className="text-5xl font-bold bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
                AbsenX
              </h1>
              <p className="text-gray-400 text-lg">Smart Attendance System</p>
            </motion.div>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="text-gray-300 text-center leading-relaxed"
            >
              Sistem absensi cerdas dengan teknologi biometrik untuk pengalaman
              yang seamless dan aman.
            </motion.p>

            {/* Features */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="space-y-3 py-4"
            >
              <div className="flex items-center justify-center gap-2 text-sm text-gray-400">
                <span className="w-1.5 h-1.5 bg-white rounded-full"></span>
                Verifikasi real-time
              </div>
              <div className="flex items-center justify-center gap-2 text-sm text-gray-400">
                <span className="w-1.5 h-1.5 bg-white rounded-full"></span>
                Teknologi Touch ID
              </div>
              <div className="flex items-center justify-center gap-2 text-sm text-gray-400">
                <span className="w-1.5 h-1.5 bg-white rounded-full"></span>
                Otomatis & Aman
              </div>
            </motion.div>

            {/* CTA Button */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.5 }}
              className="pt-4"
            >
              <Link href="/verify" className="block">
                <Button className="w-full text-lg">Absen Sekarang</Button>
              </Link>
            </motion.div>

            {/* Footer text */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              className="text-xs text-gray-500 pt-2"
            >
              Data Anda aman dan tersimpan dengan enkripsi tingkat enterprise
            </motion.p>
          </div>
        </Card>
      </motion.div>
    </Container>
  );
}
