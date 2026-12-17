import { redirect } from "next/navigation";
import { getAuthenticatedUser } from "@/server/auth/guards";

export default async function HomePage() {
  const user = await getAuthenticatedUser();
  if (user) {
    redirect("/dashboard");
  }
  redirect("/login");
}
