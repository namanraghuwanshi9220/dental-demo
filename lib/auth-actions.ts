"use server";

import { redirect } from "next/navigation";
import {
  createSession,
  destroySession,
  verifyCredentials,
} from "@/lib/auth";
import type { LoginState } from "@/lib/auth-types";

export async function loginAction(
  previousState: LoginState,
  formData: FormData,
): Promise<LoginState> {
  void previousState;

  const username = String(formData.get("username") ?? "");
  const password = String(formData.get("password") ?? "");

  if (!verifyCredentials(username, password)) {
    return { error: "Invalid username or password. Please try again." };
  }

  await createSession();
  redirect("/");
}

export async function logoutAction(): Promise<void> {
  await destroySession();
  redirect("/login");
}
