import Link from "next/link";

const links = [
  { label: "Projects", href: "/projects", external: false },
  { label: "GitHub", href: "https://github.com/Nifemi101", external: true },
  { label: "Resume", href: "/Adekogbe-Gideon-Resume.pdf", external: true },
];

const linkClass = "transition-opacity hover:opacity-50";

export default function Navbar() {
  return (
    <header className="absolute inset-x-0 top-0 z-20">
      <nav className="mx-auto flex w-full max-w-360 items-center justify-between px-6 py-6 md:px-12 md:py-8">
        <Link
          href="/"
          className="text-lg font-semibold tracking-tight md:text-xl"
        >
          DevNifemi
        </Link>

        <ul className="flex items-center gap-5 text-xs font-medium uppercase tracking-wider md:gap-10 md:text-sm">
          {links.map((link) => (
            <li key={link.label}>
              {link.external ? (
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  {link.label}
                </a>
              ) : (
                <Link href={link.href} className={linkClass}>
                  {link.label}
                </Link>
              )}
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}