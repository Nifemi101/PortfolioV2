import Link from "next/link";
import { Icon } from "@iconify/react";

const socials = [
  {
    label: "X",
    href: "https://x.com/DevNifemi",
    icon: "ri:twitter-x-line",
    external: true,
  },
  {
    label: "Instagram",
    href: "https://instagram.com/devnifemi",
    icon: "ri:instagram-line",
    external: true,
  },
  {
    label: "GitHub",
    href: "https://github.com/Nifemi101",
    icon: "ri:github-line",
    external: true,
  },
  {
    label: "Email",
    href: "mailto:adekogbegideon06@gmail.com",
    icon: "ri:mail-line",
  },
];

export default function Footer() {
  return (
    <footer className="mt-16">
      <div className="max-w-2xl mx-auto px-6 py-12 flex flex-col items-center gap-6">
        <p className="text-sm text-neutral-500 text-center">
          © MMXXVI • Adekogbe Gideon • All rights reserved
        </p>

        <div className="flex items-center gap-6">
          {socials.map(({ label, href, icon, external }) => (
            <Link
              key={label}
              href={href}
              target={external ? "_blank" : undefined}
              rel={external ? "noopener noreferrer" : undefined}
              aria-label={label}
              className="text-neutral-500 hover:text-[#0a0a0a] transition-colors"
            >
              <Icon icon={icon} width={20} height={20} />
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
}