

export default function Footer() {
  return (
      <footer className="bg-black text-gray-300 px-6 py-10">
  <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">

    {/* COLUMN 1 — Built Using */}
    <div>
      <h3 className="text-lg font-semibold text-white mb-3">Built Using</h3>
      <ul className="space-y-1 text-sm">
        <li>React + TypeScript</li>
        <li>Node.js + Express</li>
        <li>TailwindCSS</li>
        <li>OpenRouter AI API</li>
        <li>PDF/Text Parsing</li>
      </ul>
    </div>

    {/* COLUMN 2 — Social Links */}
    <div>
      <h3 className="text-lg font-semibold text-white mb-3">Connect</h3>
      <ul className="space-y-1 text-sm">
        <li>
          <a
            href="https://www.linkedin.com/in/varmavuyyuri/" target="_blank" rel="noopener noreferrer"
            className="hover:text-white transition"
          >
            LinkedIn
          </a>
        </li>
        <li>
          <a
            href="https://github.com/KrishnaVarmaVuyyuri" target="_blank" rel="noopener noreferrer"
            className="hover:text-white transition"
          >
            GitHub
          </a>
        </li>
        <li>
          <a
            href="https://vuyyuri-krishna-varma.vercel.app/" target="_blank" rel="noopener noreferrer"
            className="hover:text-white transition"
          >
            Portfolio Website
          </a>
        </li>
      </ul>
    </div>

    {/* COLUMN 3 — Built By */}
    <div>
      <h3 className="text-lg font-semibold text-white mb-3">Built By</h3>
      <p className="text-sm">Krishna Varma Vuyyuri</p>
      <p className="text-sm mt-1">Frontend Developer with Basic Backend Knowledge</p>
      <p className="text-sm opacity-70">
        Passionate about React and building AI-powered apps.
      </p>
    </div>

  </div>

  {/* COPYRIGHT ROW */}
  <div className="text-center text-sm text-gray-400 mt-10 border-t border-gray-700 pt-4">
    © {new Date().getFullYear()} Krishna Varma. All rights reserved.
  </div>
</footer>

  )
}
