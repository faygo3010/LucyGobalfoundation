import { redirect } from "next/navigation";
import { isAdmin } from "@/lib/admin-auth";
import LoginForm from "./LoginForm";

export default async function LoginPage() {
  if (await isAdmin()) redirect("/admin");

  return (
    <main className="flex flex-1 items-center justify-center px-4 py-20">
      <div className="w-full max-w-sm rounded-3xl border border-hairline bg-chalk p-7 shadow-[var(--shadow-soft)] sm:p-9">
        <p className="label-caps text-signal">Lucy Dzorgbenyiue Global Memorial Foundation</p>
        <h1 className="font-display mt-3 text-3xl text-ink">Admin login</h1>
        <LoginForm />
      </div>
    </main>
  );
}
