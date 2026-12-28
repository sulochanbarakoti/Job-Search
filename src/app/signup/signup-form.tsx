"use client";

import { useActionState } from "react";
import { createAccount } from "@/app/signup/actions";

export function SignupForm() {
  const [state, action, pending] = useActionState(createAccount, {});

  return (
    <form action={action}>
      <div className="auth-field-grid">
        <div className="auth-field">
          <label htmlFor="name">Full name</label>
          <input id="name" maxLength={100} name="name" placeholder="Your full name" required />
        </div>
        <div className="auth-field">
          <label htmlFor="username">Username</label>
          <input autoComplete="username" id="username" maxLength={32} minLength={3} name="username" pattern="[A-Za-z0-9_]+" placeholder="Choose a username" required />
        </div>
      </div>
      <div className="auth-field">
        <label htmlFor="password">Password</label>
        <input autoComplete="new-password" id="password" maxLength={72} minLength={8} name="password" placeholder="Create a password" required type="password" />
      </div>
      {state.error && <p className="auth-alert auth-alert-error" role="alert">{state.error}</p>}
      <button className="auth-submit" disabled={pending} type="submit">
        {pending ? "Creating account..." : "Create account"}
      </button>
    </form>
  );
}
