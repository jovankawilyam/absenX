"use client";

import Image from "next/image";
import { useRef, useState, useCallback, useEffect } from "react";

interface SelfieCameraProps {
  onCapture: (base64: string) => void;
  onRetry: () => void;
}

export function SelfieCamera({ onCapture, onRetry }: SelfieCameraProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const [isActive, setIsActive] = useState(false);
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const stopCamera = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    setIsActive(false);
  }, []);

  const startCamera = useCallback(async () => {
    try {
      setError(null);
      setCapturedImage(null);
      if (!navigator.mediaDevices?.getUserMedia) {
        setError("Browser ini belum mendukung akses kamera");
        return;
      }

      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "user", width: 640, height: 480 },
        audio: false,
      });

      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
      setIsActive(true);
    } catch {
      setError("Tidak dapat mengakses kamera");
    }
  }, []);

  const capture = useCallback(() => {
    if (!videoRef.current || !canvasRef.current) return;

    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!video.videoWidth || !video.videoHeight) {
      setError("Kamera belum siap. Coba ambil foto lagi.");
      return;
    }

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.drawImage(video, 0, 0);
    const base64 = canvas.toDataURL("image/jpeg", 0.7);
    setCapturedImage(base64);
  }, []);

  const confirm = useCallback(() => {
    if (capturedImage) {
      stopCamera();
      onCapture(capturedImage);
    }
  }, [capturedImage, onCapture, stopCamera]);

  const retake = useCallback(() => {
    setCapturedImage(null);
    startCamera();
    onRetry();
  }, [onRetry, startCamera]);

  useEffect(() => {
    return () => stopCamera();
  }, [stopCamera]);

  if (error) {
    return (
      <div className="text-center py-8">
        <div className="w-16 h-16 rounded-full bg-red-500/10 flex items-center justify-center mx-auto mb-4">
          <svg className="w-8 h-8 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.34 16.5c-.77.833.192 2.5 1.732 2.5z" />
          </svg>
        </div>
        <p className="text-red-400 text-sm mb-4">{error}</p>
        <button
          onClick={startCamera}
          className="px-4 py-2 bg-zinc-800 text-white rounded-xl text-sm hover:bg-zinc-700 transition-colors"
        >
          Coba Lagi
        </button>
      </div>
    );
  }

  if (capturedImage) {
    return (
      <div className="text-center">
        <div className="relative w-48 h-48 mx-auto rounded-2xl overflow-hidden border-2 border-green-500/50 mb-4">
          <Image
            src={capturedImage}
            alt="Preview"
            fill
            unoptimized
            sizes="192px"
            className="object-cover"
          />
        </div>
        <p className="text-sm text-zinc-400 mb-4">Hasil foto Anda</p>
        <div className="flex gap-3 justify-center">
          <button
            onClick={retake}
            className="px-5 py-2.5 bg-zinc-800 text-white rounded-xl text-sm font-medium hover:bg-zinc-700 transition-colors"
          >
            Foto Ulang
          </button>
          <button
            onClick={confirm}
            className="px-5 py-2.5 bg-white text-black rounded-xl text-sm font-medium hover:bg-gray-100 transition-colors"
          >
            Gunakan
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="text-center">
      {!isActive ? (
        <div>
          <div className="w-16 h-16 rounded-full bg-zinc-800 flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-zinc-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </div>
          <p className="text-sm text-zinc-400 mb-4">
            Izinkan akses kamera untuk foto selfie
          </p>
          <button
            onClick={startCamera}
            className="px-5 py-2.5 bg-white text-black rounded-xl text-sm font-medium hover:bg-gray-100 transition-colors"
          >
            Buka Kamera
          </button>
        </div>
      ) : (
        <div>
          <div className="relative w-64 h-48 mx-auto rounded-2xl overflow-hidden border border-zinc-700 mb-4 bg-zinc-900">
            <video
              ref={videoRef}
              autoPlay
              playsInline
              muted
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 border-2 border-dashed border-white/10 rounded-2xl pointer-events-none" />
          </div>
          <button
            onClick={capture}
            className="w-14 h-14 rounded-full bg-white flex items-center justify-center mx-auto hover:bg-gray-100 transition-colors active:scale-95"
          >
            <div className="w-10 h-10 rounded-full border-2 border-black" />
          </button>
        </div>
      )}

      <canvas ref={canvasRef} className="hidden" />
    </div>
  );
}
