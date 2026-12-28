import Link from "next/link";
import Image from "next/image";
import { SignupForm } from "@/app/signup/signup-form";

export default function SignupPage() {
  return (
    <main className="auth-shell">
      <section className="auth-card auth-card-signup" aria-label="Create account">
        <div className="auth-form-panel">
          <Link href="/" className="auth-brand" aria-label="Taitosi home">
            <Image src="/media/logo.jpg" alt="Taitosi" width={150} height={40} priority />
          </Link>
          <div className="auth-heading">
            <span className="auth-eyebrow">A BETTER WAY TO FIND WORK</span>
            <h1>Create your account</h1>
            <p>Join Taitosi and take the next step in your career.</p>
          </div>
          <SignupForm />
          <p className="auth-switch">Already have an account? <Link href="/login">Sign in</Link></p>
        </div>
        <aside className="auth-visual">
          <div className="auth-visual-copy">
            <span className="auth-visual-label">YOUR CAREER, YOUR WAY</span>
            <h2>Good things happen when you find the right fit.</h2>
            <p>Build your profile and find opportunities made for you.</p>
          </div>
          <Image className="auth-illustration" src="/media/find-a-job.png" alt="A job seeker searching for opportunities" width={390} height={300} />
          <div className="auth-visual-footer">Start your search with Taitosi</div>
        </aside>
      </section>
    </main>
  );
}
