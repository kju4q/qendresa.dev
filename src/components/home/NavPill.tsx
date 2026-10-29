import Link from "next/link";
import ThemeToggle from "./ThemeToggle";

const links = [
  { href: "/home", label: "Home" },
  { href: "/resources", label: "Resources" },
  { href: "/builds", label: "Builds" },
  { href: "/products", label: "Products" },
  { href: "/writing", label: "Writing" },
];

export default function NavPill({ current }: { current: string }) {
  return (
    <div className="navrow">
      <nav>
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={link.href === current ? "cur" : undefined}
            aria-current={link.href === current ? "page" : undefined}
          >
            {link.label}
          </Link>
        ))}
        <Link className="term" href="/">
          ❯ terminal
        </Link>
      </nav>
      <ThemeToggle />
    </div>
  );
}
