// Penanda perangkat internal tim (pola Ngajiku v273).
// Bila terpasang di localStorage, seluruh analytics (GA4, Meta Pixel) tidak
// dimuat dan tidak nge-fire event dari perangkat ini, apa pun jaringannya.
// Diatur lewat halaman rahasia /internal. Aman di-import dari server maupun
// client (selalu false di server).

export const INTERNAL_KEY = "dmn_internal";

export function isInternalDevice() {
  try {
    return window.localStorage.getItem(INTERNAL_KEY) === "1";
  } catch {
    return false;
  }
}
