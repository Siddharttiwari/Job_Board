import Link from "next/link";
import jobsData from "@/data/jobs.json";

export default async function Home({ searchParams }) {
  // Await searchParams to make it compatible with Next.js 15
  const params = await searchParams;
  const title = params.title || "";
  const location = params.location || "";

  // Perform server-side filtering on mock data
  let filteredJobs = jobsData;

  if (title) {
    const searchTitle = title.toLowerCase();
    filteredJobs = filteredJobs.filter(
      (job) =>
        job.title.toLowerCase().includes(searchTitle) ||
        job.company.toLowerCase().includes(searchTitle)
    );
  }

  if (location) {
    const searchLoc = location.toLowerCase();
    filteredJobs = filteredJobs.filter((job) =>
      job.location.toLowerCase().includes(searchLoc)
    );
  }

  const isFiltered = title || location;

  return (
    <div className="space-y-6">
      {/* Hero Section */}
      <div className="bg-indigo-600 rounded-lg p-6 md:p-8 text-white">
        <h1 className="text-3xl md:text-4xl font-bold">Find Your Next Job</h1>
        <p className="mt-2 text-indigo-100 text-lg">
          Browse local opportunities, internships, and part-time student roles.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {/* Filter Sidebar */}
        <div className="md:col-span-1">
          <div className="bg-white p-5 rounded-lg border border-gray-200 shadow-sm">
            <h2 className="text-lg font-bold text-gray-900 mb-4">Filter Jobs</h2>
            
            {/* Standard HTML Form for query-based SSR filtering */}
            <form method="GET" action="/" className="space-y-4">
              <div>
                <label
                  htmlFor="title"
                  className="block text-sm font-semibold text-gray-700 mb-1"
                >
                  Job Title or Company
                </label>
                <input
                  type="text"
                  id="title"
                  name="title"
                  defaultValue={title}
                  placeholder="e.g. Developer, TechStart"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-sm"
                />
              </div>

              <div>
                <label
                  htmlFor="location"
                  className="block text-sm font-semibold text-gray-700 mb-1"
                >
                  Location
                </label>
                <input
                  type="text"
                  id="location"
                  name="location"
                  defaultValue={location}
                  placeholder="e.g. Remote, New York"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-sm"
                />
              </div>

              <div className="pt-2 space-y-2">
                <button
                  type="submit"
                  className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2 px-4 rounded-md transition duration-150 text-sm cursor-pointer"
                >
                  Apply Filters
                </button>
                
                {isFiltered && (
                  <Link
                    href="/"
                    className="block text-center text-sm text-indigo-600 hover:text-indigo-800 font-medium py-1"
                  >
                    Clear Filters
                  </Link>
                )}
              </div>
            </form>
          </div>
        </div>

        {/* Job Listings Column */}
        <div className="md:col-span-3 space-y-4">
          <div className="flex justify-between items-center bg-white p-3 px-4 rounded-lg border border-gray-200 shadow-sm text-sm">
            <span className="text-gray-600">
              Found <strong className="text-gray-900">{filteredJobs.length}</strong> jobs
            </span>
            {isFiltered && (
              <span className="text-indigo-600 bg-indigo-50 px-2 py-1 rounded text-xs font-semibold">
                Filters Active
              </span>
            )}
          </div>

          {filteredJobs.length === 0 ? (
            <div className="bg-white p-12 rounded-lg border border-gray-200 text-center">
              <span className="text-3xl">🔍</span>
              <h3 className="mt-4 text-lg font-bold text-gray-900">No jobs found</h3>
              <p className="mt-1 text-gray-500 text-sm">
                Try clearing your filters or searching for something else.
              </p>
              <Link
                href="/"
                className="mt-4 inline-block bg-gray-100 hover:bg-gray-200 text-gray-800 font-semibold py-2 px-4 rounded text-sm transition"
              >
                Clear Search
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredJobs.map((job) => {
                // Determine CSS badge color based on job type
                let badgeClass = "bg-gray-100 text-gray-800";
                if (job.type === "Full-time") badgeClass = "bg-blue-100 text-blue-800";
                else if (job.type === "Part-time") badgeClass = "bg-purple-100 text-purple-800";
                else if (job.type === "Internship") badgeClass = "bg-green-100 text-green-800";

                return (
                  <div
                    key={job.id}
                    className="bg-white p-5 rounded-lg border border-gray-200 shadow-sm hover:border-gray-300 transition duration-150 flex flex-col md:flex-row justify-between gap-4"
                  >
                    <div className="space-y-2 flex-grow">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className={`px-2 py-0.5 rounded text-xs font-semibold uppercase tracking-wider ${badgeClass}`}>
                          {job.type}
                        </span>
                        <span className="text-gray-400 text-xs">• Posted {job.posted}</span>
                      </div>
                      
                      <h3 className="text-xl font-bold text-gray-900">
                        {job.title}
                      </h3>
                      
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-gray-600 font-medium">
                        <span className="flex items-center gap-1">
                          🏢 {job.company}
                        </span>
                        <span className="flex items-center gap-1">
                          📍 {job.location}
                        </span>
                        <span className="flex items-center gap-1">
                          💵 {job.salary}
                        </span>
                      </div>

                      <p className="text-gray-600 text-sm line-clamp-2 pt-1">
                        {job.description}
                      </p>
                    </div>

                    <div className="flex items-end justify-start md:justify-end shrink-0">
                      <Link
                        href={`/jobs/${job.id}`}
                        className="bg-indigo-50 text-indigo-600 hover:bg-indigo-100 font-bold py-2 px-4 rounded text-sm transition duration-150 inline-block"
                      >
                        View Details & Apply
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
