import { getMockUser } from "@/lib/api/auth/auth";
import { redirect } from "next/dist/client/components/navigation";

export default async function AuthLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const checkUser = await getMockUser();

  if (checkUser) {
    redirect("/");
  }
  return (
    <div className="bg-background-s dark:bg-background-dark text-slate-900 dark:text-slate-100 antialiased selection:bg-primary/30">
      <main>{children}</main>
    </div>
  );
}
