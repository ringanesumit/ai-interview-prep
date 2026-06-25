export default function Footer() {
  return (
    <footer className="border-t border-zinc-800 bg-zinc-900">
      <div className="max-w-6xl mx-auto px-6 py-6 flex flex-col md:flex-row justify-between items-center">

        <div>
          <h3 className="text-white font-semibold">
            AI Interview Question Generator
          </h3>

          <p className="text-zinc-400 text-sm mt-2">
            Generate technical interview questions with AI-powered answers.
          </p>
        </div>

        <div className="flex gap-5 mt-4 md:mt-0">

          <a
            href="https://www.linkedin.com/in/sumit-ringane-1990/"
            target="_blank"
            rel="noreferrer"
            className="hover:text-blue-400"
          >
            LinkedIn
          </a>

          <a
            href="https://github.com/"
            target="_blank"
            rel="noreferrer"
            className="hover:text-blue-400"
          >
            GitHub
          </a>

          <a
            href="mailto:your@email.com"
            className="hover:text-blue-400"
          >
            Contact
          </a>

        </div>

      </div>

      <div className="border-t border-zinc-800 py-3 text-center text-zinc-500 text-xs">
        © {new Date().getFullYear()} Developed by <strong>Sumit Ringane</strong>.
      </div>
    </footer>
  );
}