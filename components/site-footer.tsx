import Link from "next/link"

export function SiteFooter() {
  return (
    <footer className="bg-[#3B7A57] text-white">
      <div className="mx-auto max-w-6xl px-4 py-8">
        <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
          <div className="text-sm text-white/80">© {new Date().getFullYear()} Neighborly</div>
          <nav className="flex flex-wrap items-center gap-4 text-sm">
            <Link className="underline hover:text-[#6EE7B7] transition-colors" href="/faq">
              FAQ
            </Link>
            <Link className="underline hover:text-[#6EE7B7] transition-colors" href="/about">
              About Us
            </Link>
            <Link className="underline hover:text-[#6EE7B7] transition-colors" href="/terms">
              Terms
            </Link>
            <Link className="underline hover:text-[#6EE7B7] transition-colors" href="/privacy">
              Privacy
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  )
}
