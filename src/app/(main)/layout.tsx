// src/app/(main)/layout.tsx
import Header from "@/components/common/Header/Header";
import { getMockUser } from "@/lib/api/auth/auth";
import { redirect } from "next/navigation";

export default async function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await getMockUser();

  if (!user) {
    redirect("/login");
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Header user={user} />
      <main className="flex-1">{children}</main>
    </div>
  );
}
