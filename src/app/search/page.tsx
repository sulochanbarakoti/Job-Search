import Link from "next/link";
import { Suspense } from "react";

const cities = ["Helsinki", "Espoo", "Tampere", "Vantaa", "Oulu", "Turku", "Jyväskylä", "Lahti", "Kuopio", "Kouvola"];
const JOB_LIMIT = 12;

type JobListing = {
  id: number;
  url: string;
  jobTitle: string;
  companyName: string;
  jobGeo: string;
  jobExcerpt: string;
  jobIndustry?: string[];
  jobType?: string[];
};

class JobFeedError extends Error {}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function isStringArray(value: unknown): value is string[] {
  return Array.isArray(value) && value.every((item) => typeof item === "string");
}

function isJobListing(value: unknown): value is JobListing {
  return (
    isRecord(value) &&
    typeof value.id === "number" &&
    typeof value.url === "string" &&
    value.url.startsWith("https://jobicy.com/") &&
    typeof value.jobTitle === "string" &&
    typeof value.companyName === "string" &&
    typeof value.jobGeo === "string" &&
    typeof value.jobExcerpt === "string" &&
    (value.jobIndustry === undefined || isStringArray(value.jobIndustry)) &&
    (value.jobType === undefined || isStringArray(value.jobType))
  );
}

async function fetchJobs(query: string, city: string, category: string): Promise<JobListing[]> {
  const params = new URLSearchParams({
    count: String(JOB_LIMIT),
    geo: "finland",
  });
  const keywords = [query, city, category].filter(Boolean).join(" ").slice(0, 140).trim();

  if (keywords.length >= 2) {
    params.set("tag", keywords);
  }

  let response: Response;
  try {
    response = await fetch(`https://jobicy.com/api/jobs?${params}`, {
      next: { revalidate: 1800 },
    });
  } catch (error) {
    if (error instanceof TypeError) {
      throw new JobFeedError("Unable to connect to the jobs service.");
    }
    throw error;
  }

  if (!response.ok) {
    throw new JobFeedError(`The jobs service returned HTTP ${response.status}.`);
  }

  let data: unknown;
  try {
    data = await response.json();
  } catch (error) {
    if (error instanceof SyntaxError) {
      throw new JobFeedError("The jobs service returned an invalid response.");
    }
    throw error;
  }

  if (!isRecord(data)) {
    throw new JobFeedError("The jobs service returned an unexpected response.");
  }

  const jobs = data.jobs;
  if (!Array.isArray(jobs) || !jobs.every(isJobListing)) {
    throw new JobFeedError("The jobs service returned an unexpected response.");
  }

  return jobs.slice(0, JOB_LIMIT);
}

async function SearchResults({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; city?: string; category?: string }>;
}) {
  const params = await searchParams;
  const query = params.q?.trim() || "";
  const city = params.city || "";
  const category = params.category || "";

  let jobs: JobListing[] = [];
  let jobFeedError = false;

  try {
    jobs = await fetchJobs(query, city, category);
  } catch (error) {
    if (!(error instanceof JobFeedError)) {
      throw error;
    }
    console.error("Unable to load jobs from Jobicy:", error);
    jobFeedError = true;
  }

  return (
    <>
      <form className="jobs-filter-panel" action="/search" method="get">
        <input name="q" defaultValue={query} type="search" aria-label="Job title or keyword" placeholder="Try designer, engineer, or a company" />
        <select name="city" defaultValue={city} aria-label="Location">
          <option value="">All locations</option>
          {cities.map((location) => <option key={location} value={location}>{location}</option>)}
        </select>
        <select name="category" defaultValue={category} aria-label="Category">
          <option value="">All categories</option>
          <option>Software Developer</option>
          <option>Carpenter</option>
          <option>Plumber</option>
          <option>Lawyer</option>
          <option>Automotive Technician</option>
          <option>Legal Assistant</option>
          <option>Photographer</option>
        </select>
        <button type="submit">Search</button>
      </form>
      <div className="section-heading-row">
        <h2>Open positions</h2>
        {!jobFeedError && jobs.length > 0 && (
          <span className="jobs-result-count">Showing {jobs.length} of up to {JOB_LIMIT} jobs</span>
        )}
      </div>
      {jobFeedError ? (
        <div className="jobs-empty-state" role="alert">
          <div className="jobs-empty-icon" aria-hidden="true">!</div>
          <h2>Jobs are temporarily unavailable</h2>
          <p>We couldn&apos;t load the latest openings. Please try again shortly.</p>
        </div>
      ) : jobs.length > 0 ? (
        <>
          <div className="jobs-list">
            {jobs.map((job) => (
              <article className="job-card" key={job.id}>
                <div className="job-card-heading">
                  <div>
                    <h3>
                      <a href={job.url} target="_blank" rel="noopener noreferrer">{job.jobTitle}</a>
                    </h3>
                    <p className="job-card-company">{job.companyName}</p>
                  </div>
                  <span className="job-card-location">{job.jobGeo}</span>
                </div>
                <p className="job-card-excerpt">{job.jobExcerpt}</p>
                <div className="job-card-footer">
                  <div className="job-card-tags">
                    {job.jobType?.map((type) => <span key={type}>{type}</span>)}
                    {job.jobIndustry?.map((industry) => <span key={industry}>{industry}</span>)}
                  </div>
                  <a className="job-card-link" href={job.url} target="_blank" rel="noopener noreferrer">
                    View job on Jobicy <span aria-hidden="true">→</span>
                  </a>
                </div>
              </article>
            ))}
          </div>
          <p className="jobs-attribution">
            Job listings provided by <a href="https://jobicy.com/" target="_blank" rel="noopener noreferrer">Jobicy</a>.
          </p>
        </>
      ) : (
        <div className="jobs-empty-state">
          <div className="jobs-empty-icon" aria-hidden="true">⌕</div>
          <h2>No jobs to show just yet</h2>
          <p>We couldn&apos;t find openings for those filters. Try another search, or check back soon.</p>
          <Link className="outline-button" href="/search">Clear filters</Link>
        </div>
      )}
    </>
  );
}

export default function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; city?: string; category?: string }>;
}) {
  return (
    <main className="jobs-page">
      <div className="container-grid">
        <div className="jobs-page-heading">
          <span className="section-eyebrow">OPPORTUNITIES FOR YOU</span>
          <h1>Find your next job</h1>
          <p>Search current openings and find the right fit for your skills.</p>
        </div>
        <Suspense
          fallback={
            <div className="jobs-empty-state" role="status">
              <p>Loading job listings...</p>
            </div>
          }
        >
          <SearchResults searchParams={searchParams} />
        </Suspense>
      </div>
    </main>
  );
}
