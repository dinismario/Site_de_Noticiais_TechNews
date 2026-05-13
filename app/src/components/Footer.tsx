export default function Footer() {
  return (
    <footer className="mt-16 bg-slate-900 text-slate-300">
      <div className="mx-auto grid max-w-6xl grid-cols-3 gap-8 px-6 py-10">
        <div>
          <h3 className="mb-3 text-lg font-bold text-white">TechNews</h3>
          <p className="text-sm">Notícias e análises de T.I em tempo real.</p>
        </div>
        <div>
          <h4 className="mb-3 font-semibold text-white">Links Úteis</h4>
          <ul className="space-y-1 text-sm">
            <li><a href="/" className="hover:text-cyan-400">Home</a></li>
            <li><a href="/news" className="hover:text-cyan-400">Notícias</a></li>
            <li><a href="/blog" className="hover:text-cyan-400">Blog</a></li>
          </ul>
        </div>
        <div>
          <h4 className="mb-3 font-semibold text-white">Redes Sociais</h4>
          <ul className="space-y-1 text-sm">
            <li><a href="https://www.linkedin.com/in/dinis-mario/?skipRedirect=true" className="hover:text-cyan-400">Twitter</a></li>
            <li><a href="https://www.linkedin.com/in/dinis-mario/?skipRedirect=true" className="hover:text-cyan-400">LinkedIn</a></li>
            <li><a href="https://github.com/dinismario" className="hover:text-cyan-400">GitHub</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-slate-800 py-4 text-center text-xs">
        © {new Date().getFullYear()} TechNews — Todos os direitos reservados.
      </div>
    </footer>
  );
}
