"use server";

import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { loginSchema, signupSchema, forgotPasswordSchema } from "@/lib/validations/auth";
import type { ActionResult } from "@/types";

/**
 * Sign up a new user.
 * The database trigger (handle_new_user) auto-creates an organization.
 */
export async function signup(formData: FormData): Promise<ActionResult> {
  const raw = {
    fullName: (formData.get("fullName") as string)?.trim(),
    email: (formData.get("email") as string)?.trim().toLowerCase(),
    password: formData.get("password") as string,
    confirmPassword: formData.get("confirmPassword") as string,
  };

  const validated = signupSchema.safeParse(raw);
  if (!validated.success) {
    return { success: false, error: validated.error.issues[0]?.message || "Validation failed" };
  }

  const supabase = await createClient();

  const { error } = await supabase.auth.signUp({
    email: validated.data.email,
    password: validated.data.password,
    options: {
      data: {
        full_name: validated.data.fullName,
      },
    },
  });

  if (error) {
    return { success: false, error: error.message };
  }

  return { success: true };
}

/**
 * Log in an existing user.
 */
export async function login(formData: FormData): Promise<ActionResult> {
  const raw = {
    email: (formData.get("email") as string)?.trim().toLowerCase(),
    password: formData.get("password") as string,
  };

  const validated = loginSchema.safeParse(raw);
  if (!validated.success) {
    return { success: false, error: validated.error.issues[0]?.message || "Validation failed" };
  }

  const supabase = await createClient();

  const { error } = await supabase.auth.signInWithPassword({
    email: validated.data.email,
    password: validated.data.password,
  });

  if (error) {
    return { success: false, error: error.message };
  }

  redirect("/dashboard");
}

/**
 * Log out the current user.
 */
export async function logout(): Promise<void> {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/login");
}

/**
 * Send a password reset email.
 */
export async function forgotPassword(formData: FormData): Promise<ActionResult> {
  const raw = { email: (formData.get("email") as string)?.trim().toLowerCase() };

  const validated = forgotPasswordSchema.safeParse(raw);
  if (!validated.success) {
    return { success: false, error: validated.error.issues[0]?.message || "Validation failed" };
  }

  const supabase = await createClient();

  const { error } = await supabase.auth.resetPasswordForEmail(
    validated.data.email,
    {
      redirectTo: `${process.env.NEXT_PUBLIC_APP_URL}/auth/callback?next=/settings`,
    }
  );

  if (error) {
    return { success: false, error: error.message };
  }

  return { success: true };
}

/**
 * Server action for modal authentication (Homepage quote maker).
 * Automatically logs the user in and establishes secure session cookies
 * so navigating to the dashboard does not demand sign-in again.
 */
export async function authFromModal({
  email,
  password,
  fullName,
  mode,
}: {
  email: string;
  password: string;
  fullName?: string;
  mode: "signup" | "signin";
}): Promise<ActionResult<{ email: string; name: string }>> {
  const cleanEmail = email.trim().toLowerCase();
  const cleanPassword = password;
  const cleanName = fullName?.trim() || cleanEmail.split("@")[0];

  const supabase = await createClient();

  if (mode === "signup") {
    // 1. Attempt signup
    const { data: signUpData, error: signUpError } = await supabase.auth.signUp({
      email: cleanEmail,
      password: cleanPassword,
      options: {
        data: {
          full_name: cleanName,
        },
      },
    });

    if (signUpError) {
      // If user already exists, attempt to sign them in with provided password
      if (
        signUpError.message.toLowerCase().includes("already registered") ||
        signUpError.message.toLowerCase().includes("user already exists")
      ) {
        const { data: signInData, error: signInError } = await supabase.auth.signInWithPassword({
          email: cleanEmail,
          password: cleanPassword,
        });

        if (signInError) {
          return {
            success: false,
            error: "An account with this email already exists. Please switch to Sign In and enter your password.",
          };
        }

        const user = signInData.user;
        return {
          success: true,
          data: {
            email: user.email || cleanEmail,
            name: user.user_metadata?.full_name || cleanName,
          },
        };
      }

      return { success: false, error: signUpError.message };
    }

    // Handle Supabase email enumeration protection (empty identities array)
    if (signUpData.user && Array.isArray(signUpData.user.identities) && signUpData.user.identities.length === 0) {
      const { data: signInData, error: signInError } = await supabase.auth.signInWithPassword({
        email: cleanEmail,
        password: cleanPassword,
      });

      if (signInError) {
        return {
          success: false,
          error: "An account with this email already exists. Please switch to Sign In and enter your password.",
        };
      }

      const user = signInData.user;
      return {
        success: true,
        data: {
          email: user.email || cleanEmail,
          name: user.user_metadata?.full_name || cleanName,
        },
      };
    }

    // Auto-confirm email if confirmation is pending so session is active immediately
    if (!signUpData.session && signUpData.user?.id) {
      try {
        const { createAdminClient } = await import("@/lib/supabase/admin");
        const admin = createAdminClient();
        await admin.auth.admin.updateUserById(signUpData.user.id, {
          email_confirm: true,
        });
      } catch (adminErr) {
        console.warn("Admin auto-confirm note:", adminErr);
      }
    }

    // Explicitly sign in to set auth cookies in Next.js response headers
    const { data: signInData, error: signInError } = await supabase.auth.signInWithPassword({
      email: cleanEmail,
      password: cleanPassword,
    });

    if (signInError) {
      return { success: false, error: signInError.message };
    }

    return {
      success: true,
      data: {
        email: signInData.user.email || cleanEmail,
        name: signInData.user.user_metadata?.full_name || cleanName,
      },
    };
  } else {
    // Mode is "signin"
    const { data, error } = await supabase.auth.signInWithPassword({
      email: cleanEmail,
      password: cleanPassword,
    });

    if (error) {
      return { success: false, error: error.message };
    }

    return {
      success: true,
      data: {
        email: data.user.email || cleanEmail,
        name: data.user.user_metadata?.full_name || cleanName,
      },
    };
  }
}

/**
 * Update the current user's password (used for password reset or security settings).
 */
export async function updatePassword(formData: FormData): Promise<ActionResult> {
  const newPassword = (formData.get("newPassword") as string) || "";
  const confirmPassword = (formData.get("confirmPassword") as string) || "";

  if (!newPassword || newPassword.length < 8) {
    return { success: false, error: "Password must be at least 8 characters long." };
  }
  if (newPassword !== confirmPassword) {
    return { success: false, error: "Passwords do not match." };
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.updateUser({
    password: newPassword,
  });

  if (error) {
    return { success: false, error: error.message };
  }

  return { success: true };
}

