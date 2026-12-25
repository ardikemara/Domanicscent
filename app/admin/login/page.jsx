import { redirect } from "next/navigation";
import { isAdmin } from "@/lib/adminAuth";
import { loginAdmin, requestAdminReset } from "@/app/admin/actions";

export const dynamic = "force-dynamic";
export const metadata = { title: "Admin Login · DOMANIC", robots: { index: false, follow: false } };

export default function AdminLogin({ searchParams }) {
  if (isAdmin()) redirect("/admin/orders");
  const failed = searchParams?.e === "1";
  return (
    <div className="wrap adm adm--login">
      <p className="eyebrow">Admin</p>
      <h1>Masuk ke dashboard.</h1>
      <form action={loginAdmin} className="adm__loginform">
        <div className="field">
          <label htmlFor="username">Username</label>
          <input id="username" name="username" autoFocus required autoComplete="username" autoCapitalize="none" />
        </div>
        <div className="field">
          <label htmlFor="password">Password</label>
          <input id="password" type="password" name="password" required autoComplete="current-password" />
        </div>
        {failed && <p className="adm__err" role="alert">Username atau password salah.</p>}
        <button className="btn btn--solid" type="submit">Masuk</button>
      </form>
      <form action={requestAdminReset} className="adm__loginform">
        {searchParams?.sent === "1" ? (
          <p role="status">Kalau email pemulihan sudah diisi, link password baru sudah dikirim ke sana. Berlaku 30 menit.</p>
        ) : (
          <button className="btn btn--ghost" type="submit">Lupa password? Kirim link ke email</button>
        )}
      </form>
    </div>
  );
}
