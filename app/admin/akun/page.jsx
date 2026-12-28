import { redirect } from "next/navigation";
import { isAdmin } from "@/lib/adminAuth";
import { ADMIN_USER, MIN_PASSWORD, getAccount } from "@/lib/adminAccount";
import { changeAdminPassword } from "@/app/admin/actions";
import SalamTest from "@/components/admin/SalamTest";

export const dynamic = "force-dynamic";
export const metadata = { title: "Akun · Admin DOMANIC", robots: { index: false, follow: false } };

const ERR = {
  lama: "Password sekarang salah.",
  pendek: `Password baru minimal ${MIN_PASSWORD} karakter.`,
  beda: "Ulangi password barunya, belum sama.",
  email: "Email pemulihan belum bener.",
  simpan: "Gagal menyimpan, coba lagi.",
};

export default async function AkunPage({ searchParams }) {
  if (!isAdmin()) redirect("/admin/login");
  const acc = await getAccount();
  return (
    <div className="wrap adm adm--login">
      <h1>Akun</h1>
      {searchParams?.ok === "1" && <p role="status">Tersimpan. Pakai password baru waktu login berikutnya.</p>}
      <form action={changeAdminPassword} className="adm__loginform">
        <div className="field">
          <label htmlFor="username">Username</label>
          <input id="username" name="username" defaultValue={ADMIN_USER} readOnly autoComplete="username" />
        </div>
        <div className="field">
          <label htmlFor="current">Password sekarang</label>
          <input id="current" type="password" name="current" required autoComplete="current-password" />
        </div>
        <div className="field">
          <label htmlFor="password">Password baru (minimal {MIN_PASSWORD} karakter)</label>
          <input id="password" type="password" name="password" required minLength={MIN_PASSWORD} autoComplete="new-password" />
        </div>
        <div className="field">
          <label htmlFor="again">Ulangi password baru</label>
          <input id="again" type="password" name="again" required minLength={MIN_PASSWORD} autoComplete="new-password" />
        </div>
        <div className="field">
          <label htmlFor="email">Email pemulihan</label>
          <input id="email" type="email" name="email" required defaultValue={acc?.email || ""} autoComplete="email" />
        </div>
        <p className="adm__hint">Link buat bikin password baru dikirim ke email ini kalau kamu lupa.</p>
        {ERR[searchParams?.e] && <p className="adm__err" role="alert">{ERR[searchParams.e]}</p>}
        <button className="btn btn--solid" type="submit">Simpan</button>
      </form>
      <SalamTest />
    </div>
  );
}
