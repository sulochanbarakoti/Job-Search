"use server";

import { hash } from "bcryptjs";
import { eq } from "drizzle-orm";
import { redirect } from "next/navigation";
import { getDb } from "@/db";
import { users } from "@/db/schema";

export async function createAccount(
  _previousState: { error?: string },
  formData: FormData,
): Promise<{ error?: string }> {
  const nameValue = formData.get("name");
  const usernameValue = formData.get("username");
  const passwordValue = formData.get("password");
  const name = typeof nameValue === "string" ? nameValue.trim() : "";
  const username =
    typeof usernameValue === "string" ? usernameValue.trim().toLowerCase() : "";
  const password = typeof passwordValue === "string" ? passwordValue : "";

  if (!name || name.length > 100) {
    return { error: "Enter a name no longer than 100 characters." };
  }
  if (!/^[a-z0-9_]{3,32}$/.test(username)) {
    return { error: "Username must be 3–32 characters using letters, numbers, or underscores." };
  }
  const passwordBytes = new TextEncoder().encode(password).length;
  if (passwordBytes < 8 || passwordBytes > 72) {
    return { error: "Password must be between 8 and 72 bytes." };
  }

  const db = getDb();
  const [existingUser] = await db
    .select({ id: users.id })
    .from(users)
    .where(eq(users.username, username))
    .limit(1);

  if (existingUser) {
    return { error: "That username is already in use." };
  }

  const passwordHash = await hash(password, 12);
  const createdUsers = await db
    .insert(users)
    .values({ name, username, passwordHash })
    .onConflictDoNothing({ target: users.username })
    .returning({ id: users.id });

  if (createdUsers.length === 0) {
    return { error: "That username is already in use." };
  }

  redirect("/login?notice=registered");
}
