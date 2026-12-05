import { currentUser } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";


export async function requireAdmin() {
  const user = await currentUser(); 
  if (!user) redirect("/login/");
  const email = user.primaryEmailAddress;
  const admin = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  if (!admin || email?.verification?.status !== "verified" || email.emailAddress.toLowerCase() !== admin) redirect("/");
  return { email: email.emailAddress };
}
