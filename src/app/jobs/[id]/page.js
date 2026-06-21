import { redirect } from "next/navigation";
import Link from "next/link";
import jobsData from "@/data/jobs.json";

export default async function JobDetailPage({ params }) {
  // Await params for compatibility with Next.js 15
  const resolvedParams = await params;
  const { id } = resolvedParams;

  const job = jobsData.find((j) => j.id === id);

  // If job is not found, render a friendly error state
  if (!job) {
    return (
      <div className="bg-white p-8 rounded-lg border border-gray-200 text-center max-w-md mx-auto my-12 shadow-sm">
        <span className="text-3xl">⚠️</span>
        <h3 className="mt-4 text-lg font-bold text-gray-900">Job Not Found</h3>
        <p className="mt-1 text-gray-500 text-sm">
          The job listing you are looking for does not exist or has expired.
        </p>
        <Link
          href="/"
          className="mt-6 inline-block bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2 px-4 rounded text-sm transition"
        >
          Back to Home
        </Link>
      </div>
    );
  }

  // Server Action to handle the application form submission
  async function applyToJob(formData) {
    "use server";

    const fullName = formData.get("fullName");
    const email = formData.get("email");
    const resumeText = formData.get("resumeText");

    if (!fullName || !email || !resumeText) {
      // Basic fallback validation
      return;
    }

    // Simulate submission and redirect to success landing page
    redirect(
      `/jobs/apply-success?name=${encodeURIComponent(fullName)}&job=${encodeURIComponent(job.title)}&company=${encodeURIComponent(job.company)}`
    );
  }

  // Style helper for job type tags
  let badgeClass = "bg-gray-100 text-gray-800";
  if (job.type === "Full-time") badgeClass = "bg-blue-100 text-blue-800";
  else if (job.type === "Part-time") badgeClass = "bg-purple-100 text-purple-800";
  else if (job.type === "Internship") badgeClass = "bg-green-100 text-green-800";

  return (
    <div className="space-y-6">
      {/* Back to listings button */}
      <div>
        <Link
          href="/"
          className="inline-flex items-center text-sm font-semibold text-indigo-600 hover:text-indigo-800 gap-1"
        >
          ← Back to Job Listings
        </Link>
      </div>

      {/* Main Layout: Details left, Form right */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Job Details Card */}
        <div className="lg:col-span-2 bg-white p-6 md:p-8 rounded-lg border border-gray-200 shadow-sm space-y-6">
          <div className="border-b border-gray-100 pb-4">
            <span className={`px-2.5 py-0.5 rounded text-xs font-semibold uppercase tracking-wider ${badgeClass}`}>
              {job.type}
            </span>
            <h1 className="text-2xl md:text-3xl font-extrabold text-gray-900 mt-2">
              {job.title}
            </h1>
            <div className="flex flex-wrap gap-y-1 gap-x-4 mt-2 text-sm font-medium text-gray-600">
              <span>🏢 {job.company}</span>
              <span>📍 {job.location}</span>
              <span>💵 {job.salary}</span>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <h2 className="text-lg font-bold text-gray-900">Job Description</h2>
              <p className="mt-2 text-gray-700 leading-relaxed text-sm">
                {job.description}
              </p>
            </div>

            <div>
              <h2 className="text-lg font-bold text-gray-900">Requirements</h2>
              <ul className="list-disc list-inside mt-2 space-y-1.5 text-gray-700 text-sm">
                {job.requirements.map((req, index) => (
                  <li key={index}>{req}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Job Application Form Card */}
        <div className="lg:col-span-1">
          <div className="bg-indigo-50 p-6 rounded-lg border border-indigo-100 shadow-sm sticky top-24">
            <h2 className="text-lg font-bold text-indigo-900 mb-2">Apply for this Job</h2>
            <p className="text-xs text-indigo-700 mb-4">
              Submit your application details below. All fields with * are required.
            </p>

            <form action={applyToJob} className="space-y-4">
              <div>
                <label
                  htmlFor="fullName"
                  className="block text-xs font-bold text-indigo-900 uppercase mb-1"
                >
                  Full Name *
                </label>
                <input
                  type="text"
                  id="fullName"
                  name="fullName"
                  required
                  placeholder="John Doe"
                  className="w-full px-3 py-2 bg-white border border-indigo-200 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-sm"
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block text-xs font-bold text-indigo-900 uppercase mb-1"
                >
                  Email Address *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  placeholder="johndoe@example.com"
                  className="w-full px-3 py-2 bg-white border border-indigo-200 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-sm"
                />
              </div>

              <div>
                <label
                  htmlFor="resumeText"
                  className="block text-xs font-bold text-indigo-900 uppercase mb-1"
                >
                  Resume / CV Text *
                </label>
                <textarea
                  id="resumeText"
                  name="resumeText"
                  rows="4"
                  required
                  placeholder="Paste your resume details here..."
                  className="w-full px-3 py-2 bg-white border border-indigo-200 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-sm resize-none"
                ></textarea>
              </div>

              <div>
                <label
                  htmlFor="coverLetter"
                  className="block text-xs font-bold text-indigo-900 uppercase mb-1"
                >
                  Cover Letter (Optional)
                </label>
                <textarea
                  id="coverLetter"
                  name="coverLetter"
                  rows="3"
                  placeholder="Why do you want this job?"
                  className="w-full px-3 py-2 bg-white border border-indigo-200 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-sm resize-none"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2.5 px-4 rounded-md transition duration-150 text-sm cursor-pointer shadow-sm mt-2"
              >
                Submit Application
              </button>
            </form>
          </div>
        </div>

      </div>
    </div>
  );
}
