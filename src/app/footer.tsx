import Image from "next/image";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container-grid footer-grid">
        <div>
          <Link href="/" aria-label="Taitosi home">
            <Image src="/media/logo.jpg" alt="Taitosi" className="footer-logo" width={150} height={42} />
          </Link>
          <p>Connecting people with opportunities to grow. Find your next role or share an opening with job seekers across Finland.</p>
        </div>
        <nav aria-label="Footer navigation">
          <Link href="/search">Find jobs</Link>
          <Link href="/signup">Create account</Link>
          <Link href="/login">Sign in</Link>
        </nav>
      </div>
      <div className="footer-bottom">© 2026 Taitosi. All rights reserved.</div>
    </footer>
  );
}
