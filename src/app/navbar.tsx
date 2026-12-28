import Link from "next/link";
import Image from "next/image";
import { connection } from "next/server";
import { auth, signOut } from "@/auth";

export function NavbarFallback() {
  return (
    <header className="site-navbar">
      <nav aria-label="Main navigation" className="navbar-inner">
        <Link href="/" aria-label="Taitosi home">
          <Image className="site-logo" src="/media/logo.jpg" alt="Taitosi" width={150} height={40} priority />
        </Link>
      </nav>
    </header>
  );
}

export async function Navbar() {
  await connection();
  const session = await auth();

  return (
    <header className="site-navbar">
      <nav aria-label="Main navigation" className="navbar-inner">
        <Link href="/" aria-label="Taitosi home">
          <Image className="site-logo" src="/media/logo.jpg" alt="Taitosi" width={150} height={40} priority />
        </Link>
        <details className="navbar-menu">
          <summary aria-label="Open navigation menu"><span /><span /><span /></summary>
          <div className="navbar-links">
            <Link href="/search">Find jobs</Link>
            {session?.user ? (
              <>
                <span className="site-user-name">Hi, {session.user.name}</span>
                <form
                  action={async () => {
                    "use server";
                    await signOut({ redirectTo: "/" });
                  }}
                >
                  <button className="nav-outline-button" type="submit">Sign out</button>
                </form>
              </>
            ) : (
              <>
                <Link href="/login">Sign in</Link>
                <Link className="nav-success-button" href="/signup">Create account</Link>
              </>
            )}
          </div>
        </details>
      </nav>
    </header>
  );
}
