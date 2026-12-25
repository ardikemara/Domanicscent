import Link from "next/link";
import { ADMIN_USER, MIN_PASSWORD, accountForReset } from "@/lib/adminAccount";
import { resetAdminPassword } from "@/app/admin/actions";

export const dynamic = "force-dynamic";
export const metadata = {
  title: "Password baru · Admin DOMANIC",
  robots: { index: false, follow: false },
  referrer: "no-referrer", // token ada di URL, jangan bocor ke situs lain
};

const ERR = {
  pendek: `Password baru minimal ${MIN_PASSWORD} karakter.`,
  beda: "Ulangi password barunya, belum sama.",
};

export default async function ResetPage({ searchParams }) {
  const token = String(searchParams?.token || "");
  if (!(await accountForReset(token))) {
    return (
      <div className="wrap adm adm--login">
        <h1>Link sudah nggak berlaku.</h1>
        <p>Minta link baru dari <Link href="/admin/login"><u>halaman login</u></Link>.</p>
      </div>
    );
  }
  return (
    <div className="wrap adm adm--login">
      <h1>Bikin password baru.</h1>
      <form action={resetAdminPassword} className="adm__loginform">
        <input type="hidden" name="token" value={token} />
        <div className="field">
          <label htmlFor="username">Username</label>
          <input id="username" name="username" defaultValue={ADMIN_USER} readOnly autoComplete="username" />
        </div>
        <div className="field">
          <label htmlFor="password">Password baru (minimal {MIN_PASSWORD} karakter)</label>
          <input id="password" type="password" name="password" required minLength={MIN_PASSWORD} autoComplete="new-password" />
        </div>
        <div className="field">
          <label htmlFor="again">Ulangi password baru</label>
          <input id="again" type="password" name="again" required minLength={MIN_PASSWORD} autoComplete="new-password" />
        </div>
        {ERR[searchParams?.e] && <p className="adm__err" role="alert">{ERR[searchParams.e]}</p>}
        <button className="btn btn--solid" type="submit">Simpan dan masuk</button>
      </form>
    </div>
  );
}
