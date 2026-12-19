const links = [
  { href: '#about', label: 'About' },
  { href: '#full-stack', label: 'Full-Stack', phone: true },
  { href: '#data-analysis', label: 'Data Analysis', phone: true },
  { href: '#skills', label: 'Skills' },
]

export default function Nav() {
  return (
    <nav className="fixed bottom-5 left-1/2 z-50 flex -translate-x-1/2 items-center gap-1 rounded-full bg-ink/95 py-1.5 pl-2 pr-1.5 shadow-pill backdrop-blur">
      <a
        href="#top"
        aria-label="Home"
        className="flex h-9 w-9 items-center justify-center rounded-full text-white transition-colors hover:bg-white/10"
      >
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 10.5 12 3l9 7.5" />
          <path d="M5 9.5V21h14V9.5" />
        </svg>
      </a>
      {links.map((l) => (
        <a
          key={l.href}
          href={l.href}
          className={`whitespace-nowrap rounded-full px-2 py-2 text-[13px] font-medium text-white/90 transition-colors hover:bg-white/10 sm:block sm:px-3.5 ${
            l.phone ? 'block' : 'hidden'
          }`}
        >
          {l.label}
        </a>
      ))}
      <a
        href="#contact"
        className="whitespace-nowrap rounded-full bg-accent px-3 py-2 sm:px-4 text-[13px] font-semibold text-white transition-colors hover:bg-accentdark"
      >
        Contact me
      </a>
    </nav>
  )
}
