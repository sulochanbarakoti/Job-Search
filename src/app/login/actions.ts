"use server";

import { AuthError } from "next-auth";
import { signIn } from "@/auth";

export async function login(
  _previousState: { error?: string },
  formData: FormData,
): Promise<{ error?: string }> {
  const username = formData.get("username");
  const password = formData.get("password");

  if (
    typeof username !== "string" ||
    typeof password !== "string" ||
    !username.trim() ||
    !password
  ) {
    return { error: "Enter your username and password." };
  }

  try {
    await signIn("credentials", {
      username: username.trim().toLowerCase(),
      password,
      redirectTo: "/",
    });
  } catch (error) {
    if (error instanceof AuthError) {
      return { error: "Invalid username or password." };
    }
    throw error;
  }

  return {};
}
