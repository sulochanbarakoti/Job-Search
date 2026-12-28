import Link from "next/link";
import Image from "next/image";

export default function Home() {
  return (
    <main>
      <section className="home-hero">
        <div className="hero-slide hero-slide-one" aria-hidden="true" />
        <div className="hero-slide hero-slide-two" aria-hidden="true" />
        <div className="hero-slide hero-slide-three" aria-hidden="true" />
        <div className="home-hero-overlay">
          <div className="home-hero-content">
            <span className="home-hero-kicker">FIND YOUR NEXT OPPORTUNITY</span>
            <h1>Make your next move a great one.</h1>
            <p>Explore jobs and find the right place to grow your career.</p>
            <form className="home-search-form" action="/search" method="get">
              <label>
                <span>What are you looking for?</span>
                <input name="q" type="search" aria-label="Job title or keyword" placeholder="Job title, skill, or company" />
              </label>
              <label>
                <span>Where?</span>
                <select name="city" aria-label="Choose a city" defaultValue="">
                  <option value="">All locations</option>
                  {["Helsinki","Espoo","Tampere","Vantaa","Oulu","Turku","Jyväskylä","Lahti","Kuopio","Kouvola"].map((city) => (
                    <option key={city} value={city}>{city}</option>
                  ))}
                </select>
              </label>
              <button type="submit"><span>Search jobs</span><span aria-hidden="true">→</span></button>
            </form>
            <p className="hero-search-hint">Popular: <Link href="/search?q=Software%20Developer">Software Developer</Link> · <Link href="/search?q=Designer">Designer</Link> · <Link href="/search?city=Helsinki">Helsinki</Link></p>
          </div>
        </div>
      </section>

      <section className="popular-roles-section">
        <div className="container-grid">
          <div>
            <span className="section-eyebrow">EXPLORE THE POSSIBILITIES</span>
            <h2>Discover work that fits your skills.</h2>
            <p className="popular-roles-intro">Start with a role you&apos;re interested in. Your next opportunity may be closer than you think.</p>
            <div className="popular-role-list">
              {["Software Developer","Carpenter","Plumber","Lawyer","Automotive Technician","Legal Assistant","Photographer"].map((category) => (
                <Link key={category} href={`/search?q=${encodeURIComponent(category)}`}>{category}</Link>
              ))}
            </div>
          </div>
          <div className="popular-roles-image">
            <Image src="/media/find-a-job.png" alt="Explore job opportunities" width={420} height={420} />
          </div>
        </div>
      </section>

      <section className="featured-jobs-section">
        <div className="container-grid">
          <div className="section-heading-row">
            <div>
              <span className="section-eyebrow">YOUR NEXT STEP</span>
              <h2>A simpler way to find work.</h2>
              <p>Start exploring opportunities and take the next step in your career.</p>
            </div>
            <Link className="outline-button" href="/search">Browse all jobs</Link>
          </div>
          <div className="feature-grid">
            <article className="feature-card">
              <span className="feature-icon" aria-hidden="true">⌕</span>
              <span className="feature-step">01 / EXPLORE</span>
              <h3>Search with purpose</h3>
              <p>Find roles by keyword and location, then narrow in on work that fits.</p>
              <Link href="/search">Explore openings <span aria-hidden="true">→</span></Link>
            </article>
            <article className="feature-card feature-card-highlight">
              <span className="feature-icon" aria-hidden="true">✳</span>
              <span className="feature-step">02 / DISCOVER</span>
              <h3>Find your kind of work</h3>
              <p>Browse popular job categories and discover a path that matches your skills.</p>
              <Link href="/search">Browse job categories <span aria-hidden="true">→</span></Link>
            </article>
            <article className="feature-card">
              <span className="feature-icon" aria-hidden="true">↗</span>
              <span className="feature-step">03 / GET STARTED</span>
              <h3>Make your next move</h3>
              <p>Create an account and be ready for the opportunities ahead.</p>
              <Link href="/signup">Create your account <span aria-hidden="true">→</span></Link>
            </article>
          </div>
        </div>
      </section>

    </main>
  );
}
