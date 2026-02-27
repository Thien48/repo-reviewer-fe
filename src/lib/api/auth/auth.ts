// src/lib/auth.ts
import { User } from "@/types/User";

export async function getMockUser(): Promise<User | null> {
  // Giả lập độ trễ của network/database
  await new Promise((resolve) => setTimeout(resolve, 500));

  return {
    name: "Alex Developer",
    plan: "Pro Plan",
    email: "sZB4E@example.com",
    avatar:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBF_iZ1GxZ3v2TXCgwS7L8Hl7XhL-jbchapjBkgDknTgZOsTxn0qPk69yZKV94hkTwhlKO8GCRzYJp4jQ0DanTtmjslsv2I4vGIiiDciCSu-BClOCUUmUm4zLROfl5TWh4qeyIUjk52JioZ29K9Tj9bUJ4ucbxG3oho8-Ysdpp0l-RpMiTSr5KnN9m96u-w6OuosFyzsWvAQezsCqT4Tf_gsL8IFi73-cuM6oea-hhSeJByqOkCTeQM5MpzslEHsXdNm6r2tP7-vEk",
  };
}
