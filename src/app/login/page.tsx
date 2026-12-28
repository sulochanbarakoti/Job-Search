import Link from "next/link";
import Image from "next/image";
import { LoginForm } from "@/app/login/login-form";

export default function LoginPage() {
  return (
    <main className="auth-shell">
      <section className="auth-card" aria-label="Sign in">
        <div className="auth-form-panel">
          <Link href="/" className="auth-brand" aria-label="Taitosi home">
            <Image src="/media/logo.jpg" alt="Taitosi" width={150} height={40} priority />
          </Link>
          <div className="auth-heading">
            <span className="auth-eyebrow">YOUR NEXT CHAPTER STARTS HERE</span>
            <h1>Welcome back</h1>
            <p>Sign in to continue your job search.</p>
          </div>
          <LoginForm />
          <p className="auth-switch">New to Taitosi? <Link href="/signup">Create an account</Link></p>
        </div>
        <aside className="auth-visual">
          <div className="auth-visual-copy">
            <span className="auth-visual-label">MAKE YOUR MOVE</span>
            <h2>Find work that moves you forward.</h2>
            <p>Discover opportunities and connect with your next team.</p>
          </div>
          <Image className="auth-illustration" src="/media/find-a-job.png" alt="A job seeker searching for opportunities" width={390} height={300} />
          <div className="auth-visual-footer">Your next opportunity is out there</div>
        </aside>
      </section>
    </main>
  );
}
