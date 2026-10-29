const links = [
  { href: "https://github.com/kju4q", label: "github" },
  { href: "https://twitter.com/kjut4q", label: "twitter" },
  { href: "https://www.linkedin.com/in/qendresahoti/", label: "linkedin" },
  { href: "mailto:hello@qendresa.dev", label: "email" },
];

export default function HomeFooter() {
  return (
    <footer>
      <span>
        <span className="p">❯</span> © {new Date().getFullYear()} Qendresa Hoti
      </span>
      <div className="l">
        {links.map((link) => (
          <a
            key={link.label}
            href={link.href}
            target={link.href.startsWith("http") ? "_blank" : undefined}
            rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
          >
            {link.label}
          </a>
        ))}
      </div>
    </footer>
  );
}
