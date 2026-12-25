import "server-only";
import crypto from "crypto";
import { getSql } from "@/lib/db";
import { checkPassword } from "@/lib/adminAuth";

// Akun admin: satu username. Password (hash scrypt) dan email pemulihan ada di
// domanic.admin_users, jadi bisa diganti dari /admin/akun tanpa buka Vercel.
// Selama barisnya belum ada, ADMIN_PASSWORD dari env masih berlaku. Begitu
// password diganti, env itu nggak bisa lagi dipakai login (cuma buat tanda
// tangan cookie). Jalan darurat: hapus barisnya, ADMIN_PASSWORD berlaku lagi.
export const ADMIN_USER = "ardi";
export const MIN_PASSWORD = 10;
const RESET_MINUTES = 30;

function hashPassword(pw) {
  const salt = crypto.randomBytes(16);
  return `${salt.toString("hex")}:${crypto.scryptSync(pw, salt, 64).toString("hex")}`;
}

function matches(pw, stored) {
  const [salt, hash] = String(stored).split(":");
  const got = crypto.scryptSync(String(pw || ""), Buffer.from(salt, "hex"), 64);
  return crypto.timingSafeEqual(got, Buffer.from(hash, "hex"));
}

// null = belum pernah ganti password (atau tabelnya belum dibuat). Error DB lain
// dilempar, biar password lama nggak hidup lagi cuma karena DB lagi gangguan.
export async function getAccount() {
  const sql = getSql();
  try {
    const rows = await sql`
      select password_hash, email from domanic.admin_users where username = ${ADMIN_USER} limit 1`;
    return rows[0] || null;
  } catch (e) {
    if (e?.code === "42P01") return null;
    throw e;
  }
}

export async function verifyLogin(username, password) {
  if (String(username || "").trim().toLowerCase() !== ADMIN_USER) return false;
  const acc = await getAccount();
  return acc ? matches(password, acc.password_hash) : checkPassword(password);
}

// Return kode error buat ditampilin, atau null kalau password barunya oke.
export function passwordProblem(pw, again) {
  if (String(pw || "").length < MIN_PASSWORD) return "pendek";
  if (pw !== again) return "beda";
  return null;
}

export async function saveAccount(password, email) {
  const sql = getSql();
  await sql`
    insert into domanic.admin_users (username, password_hash, email)
    values (${ADMIN_USER}, ${hashPassword(password)}, ${email})
    on conflict (username) do update
    set password_hash = excluded.password_hash, email = excluded.email, updated_at = now()`;
}

// Token reset ditandatangani pakai hash password sekarang, jadi otomatis hangus
// begitu password-nya berubah (sekali pakai) dan nggak perlu disimpan.
function signReset(exp, passwordHash) {
  return crypto
    .createHmac("sha256", `${process.env.ADMIN_PASSWORD}::${passwordHash}`)
    .update(`admin-reset:${exp}`)
    .digest("hex");
}

// Email + token kalau boleh kirim sekarang (maksimal sekali per 2 menit), selain itu null.
export async function startReset() {
  const sql = getSql();
  const rows = await sql`
    update domanic.admin_users set reset_sent_at = now()
    where username = ${ADMIN_USER} and email is not null
      and (reset_sent_at is null or reset_sent_at < now() - interval '2 minutes')
    returning email, password_hash`;
  if (rows.length === 0) return null;
  const exp = Date.now() + RESET_MINUTES * 60 * 1000;
  return { email: rows[0].email, token: `${exp}.${signReset(exp, rows[0].password_hash)}` };
}

// Akun kalau tokennya sah, selain itu null.
export async function accountForReset(token) {
  const [expStr, sig] = String(token || "").split(".");
  const exp = parseInt(expStr, 10);
  if (!exp || Date.now() > exp || !/^[0-9a-f]{64}$/.test(sig || "")) return null;
  const acc = await getAccount();
  if (!acc) return null;
  const ok = crypto.timingSafeEqual(Buffer.from(signReset(exp, acc.password_hash), "hex"), Buffer.from(sig, "hex"));
  return ok ? acc : null;
}
