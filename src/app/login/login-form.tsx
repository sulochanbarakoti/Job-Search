"use client";

import { useActionState } from "react";
import { login } from "@/app/login/actions";

export function LoginForm() {
  const [state, action, pending] = useActionState(login, {});

  return (
    <form action={action}>
      <div className="auth-field">
        <label htmlFor="username">Email or username</label>
        <input autoComplete="username" id="username" name="username" placeholder="you@example.com" required />
      </div>
      <div className="auth-field">
        <label htmlFor="password">Password</label>
        <input autoComplete="current-password" id="password" name="password" placeholder="Enter your password" required type="password" />
      </div>
      {state.error && <p className="auth-alert auth-alert-error" role="alert">{state.error}</p>}
      <button className="auth-submit" disabled={pending} type="submit">
        {pending ? "Signing in..." : "Sign in"}
      </button>
    </form>
  );
}
