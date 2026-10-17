import Link from "next/link";

const links = [
  { label: "Projects", href: "#projects", external: false },
  { label: "GitHub", href: "https://github.com/Nifemi101", external: true },
  { label: "Resume", href: "/resume.pdf", external: true },
];

export default function Navbar() {
  return (
    <header className="absolute inset-x-0 top-0 z-20">
      <nav className="mx-auto flex w-full max-w-[1440px] items-center justify-between px-6 py-6 md:px-12 md:py-8">
        <Link
          href="/"
          className="text-lg font-semibold tracking-tight md:text-xl"
        >
          DevNifemi
        </Link>

        <ul className="flex items-center gap-5 text-xs font-medium uppercase tracking-wider md:gap-10 md:text-sm">
          {links.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                target={link.external ? "_blank" : undefined}
                rel={link.external ? "noopener noreferrer" : undefined}
                className="transition-opacity hover:opacity-50"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}