import Link from "next/link";

export default async function ApplySuccessPage({ searchParams }) {
  // Await searchParams for compatibility with Next.js 15
  const params = await searchParams;
  const name = params.name || "Applicant";
  const job = params.job || "the job";
  const company = params.company || "the company";

  return (
    <div className="max-w-md mx-auto my-12">
      <div className="bg-white p-8 rounded-lg border border-gray-200 shadow-sm text-center space-y-6">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-100 text-green-600 text-3xl mx-auto">
          ✅
        </div>

        <div className="space-y-2">
          <h1 className="text-2xl font-bold text-gray-900">Application Submitted!</h1>
          <p className="text-gray-500 text-sm">
            Thank you for applying. Your application has been processed.
          </p>
        </div>

        <div className="bg-gray-50 p-4 rounded-md border border-gray-150 text-left text-sm text-gray-700 space-y-2">
          <p>
            <strong>Applicant Name:</strong> {name}
          </p>
          <p>
            <strong>Position Applied:</strong> {job}
          </p>
          <p>
            <strong>Company:</strong> {company}
          </p>
        </div>

        <p className="text-xs text-gray-500 italic">
          A confirmation email has been simulated. The hiring team will review your application soon.
        </p>

        <div>
          <Link
            href="/"
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2.5 px-4 rounded-md transition duration-150 text-sm inline-block"
          >
            Back to Job Board
          </Link>
        </div>
      </div>
    </div>
  );
}
