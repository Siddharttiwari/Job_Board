import "./globals.css";

export const metadata = {
  title: "Student Job Board",
  description: "A simple job board project with SSR filtering built with Next.js and Tailwind CSS",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-800 min-h-screen flex flex-col font-sans">
        <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
          <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
            <a href="/" className="flex items-center gap-2 text-xl font-bold text-indigo-600 hover:text-indigo-800">
              <span>🎓</span>
              <span>Student Job Board</span>
            </a>
            <nav className="flex gap-4">
              <a href="/" className="text-gray-600 hover:text-indigo-600 font-medium">Home</a>
              <span className="text-gray-300">|</span>
              <span className="text-gray-500 text-sm italic">Class Project</span>
            </nav>
          </div>
        </header>

        <main className="flex-grow max-w-6xl w-full mx-auto p-4 md:p-6">
          {children}
        </main>

        <footer className="bg-white border-t border-gray-200 mt-auto">
          <div className="max-w-6xl mx-auto px-4 py-6 text-center text-gray-500 text-sm">
            <p>© 2026 Student Job Board. Created for the Web Development course.</p>
            <p className="mt-1 text-gray-400">Powered by Next.js, React, and Tailwind CSS.</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
