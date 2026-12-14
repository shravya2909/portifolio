export function Footer() {
  return (
    <footer id="contact" className="border-t border-[var(--line)] bg-charcoal-deep px-[var(--gutter)] py-14">
      <div className="mx-auto grid max-w-[1280px] gap-10 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="font-serif text-lg">Shravya Gadupuri</p>
          <p className="mt-1 text-sm text-cream-dim">Chennai, India</p>
        </div>
        <div>
          <p className="mb-2 text-xs uppercase tracking-wide text-cream-dim">Contact</p>
          <a href="mailto:shravyagadupuri@gmail.com" className="text-sm hover:text-maroon-bright">
            shravyagadupuri@gmail.com
          </a>
        </div>
        <div>
          <p className="mb-2 text-xs uppercase tracking-wide text-cream-dim">Elsewhere</p>
          <div className="flex flex-col gap-1">
            <a
              href="https://www.linkedin.com/in/shravyag29/"
              target="_blank"
              rel="noopener"
              className="text-sm hover:text-maroon-bright"
            >
              LinkedIn
            </a>
            <a
              href="https://github.com/shravya2909"
              target="_blank"
              rel="noopener"
              className="text-sm hover:text-maroon-bright"
            >
              GitHub
            </a>
          </div>
        </div>
        <div>
          <p className="mb-2 text-xs uppercase tracking-wide text-cream-dim">Résumé</p>
          <a href="/Shravya%20CV.pdf" download className="text-sm hover:text-maroon-bright">
            Download PDF
          </a>
        </div>
      </div>
      <p className="mx-auto mt-10 max-w-[1280px] text-xs text-cream-dim">© 2026 Shravya Gadupuri.</p>
    </footer>
  );
}
