import { redirect } from "next/navigation";
import { LoginForm } from "@/features/auth/login-form";
import { getAuthenticatedUser } from "@/server/auth/guards";

export default async function LoginPage() {
  const user = await getAuthenticatedUser();
  if (user) {
    redirect("/dashboard");
  }

  const showDemoHints =
    process.env.NODE_ENV !== "production" ||
    process.env.NEXT_PUBLIC_ENABLE_DEMO_HINTS === "true";

  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-4 py-12">
      <LoginForm showDemoHints={showDemoHints} />
    </main>
  );
}
