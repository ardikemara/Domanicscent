"use client";

import { useSyncExternalStore } from "react";
import { isInternalDevice } from "@/lib/internalDevice";

// Gerbang analytics (pola Ngajiku v273): menahan SEMUA skrip analytics bila
// perangkat ditandai internal lewat /internal.
// Status tiga kemungkinan: null (belum hidrasi, belum tahu), true (perangkat
// internal), false (pengunjung biasa). Skrip HANYA dimuat saat false, jadi
// tidak ada event yang bocor sepersekian detik sebelum status diketahui.

// localStorage tidak berubah tanpa reload halaman (toggle di /internal
// memanggil reload), jadi tidak ada yang perlu disubscribe.
const subscribe = () => () => {};
const serverSnapshot = () => null;

export function useIsInternalDevice() {
  return useSyncExternalStore(subscribe, isInternalDevice, serverSnapshot);
}

export default function AnalyticsGate({ children }) {
  const internal = useIsInternalDevice();
  // Sebelum hidrasi (null) dan pada perangkat internal (true): jangan muat apa pun.
  if (internal !== false) return null;
  return <>{children}</>;
}
