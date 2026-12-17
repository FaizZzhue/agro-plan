import { redirect } from "next/navigation";
import { NextResponse } from "next/server";
import type { Role } from "@prisma/client";
import { auth } from "@/server/auth/auth";
import { canAccessRoles } from "@/server/auth/roles";

export type AuthenticatedUser = {
  id: string;
  name: string;
  email: string;
  role: Role;
};

type RoleGuardResult =
  | { ok: true; user: AuthenticatedUser }
  | { ok: false; response: NextResponse };

function buildAuthError(
  status: 401 | 403,
  code: "UNAUTHORIZED" | "FORBIDDEN",
  message: string,
): NextResponse {
  return NextResponse.json(
    {
      success: false,
      error: { code, message, details: null },
    },
    { status },
  );
}

export async function getAuthenticatedUser(): Promise<AuthenticatedUser | null> {
  const session = await auth();
  const user = session?.user;
  if (!user?.id || !user.email || !user.role) {
    return null;
  }
  return {
    id: user.id,
    name: user.name ?? user.email,
    email: user.email,
    role: user.role,
  };
}

/**
 * Enforces session and RBAC inside Next.js Route Handlers.
 * Returns normalized 401/403 JSON envelopes matching docs/API-CONTRACT.md.
 */
export async function requireRole(
  allowedRoles: readonly Role[],
): Promise<RoleGuardResult> {
  const user = await getAuthenticatedUser();
  if (!user) {
    return {
      ok: false,
      response: buildAuthError(
        401,
        "UNAUTHORIZED",
        "Autentikasi diperlukan untuk mengakses endpoint ini.",
      ),
    };
  }

  if (!canAccessRoles(user.role, allowedRoles)) {
    return {
      ok: false,
      response: buildAuthError(
        403,
        "FORBIDDEN",
        "Peran akun Anda tidak memiliki izin untuk aksi ini.",
      ),
    };
  }

  return { ok: true, user };
}

/**
 * Enforces session and RBAC inside Server Components / Pages.
 */
export async function requirePageRole(
  allowedRoles: readonly Role[],
): Promise<AuthenticatedUser> {
  const user = await getAuthenticatedUser();
  if (!user) {
    redirect("/login");
  }
  if (!canAccessRoles(user.role, allowedRoles)) {
    redirect("/dashboard?error=forbidden");
  }
  return user;
}
