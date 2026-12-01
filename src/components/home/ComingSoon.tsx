import "@/app/home/home-page.css";
import NavPill from "./NavPill";
import HomeFooter from "./HomeFooter";

const MOMENTS = ["know", "think", "build", "check", "think", "build"] as const;

// A simple grid of empty cards in the moment palette, used as the blurred
// preview for sections that have no built page yet
export function EmptyCards() {
  return (
    <div className="soon-cards">
      {MOMENTS.map((m, i) => (
        <div key={i} className={`soon-card m-${m}`}>
          <i className="bar eyebrow" />
          <i className="bar title" />
          <i className="bar line" />
          <i className="bar line short" />
        </div>
      ))}
    </div>
  );
}

// Shared "coming soon" page for a section: its nav and footer, the section
// title, one sentence on what it will hold, and a blurred preview behind the
// complaining cat. The preview is decorative: inert, hidden from screen readers,
// and nothing in it can be clicked or focused.
export default function ComingSoon({
  route,
  name,
  title,
  sentence,
  preview = <EmptyCards />,
}: {
  route: string;
  name: string;
  title: string;
  sentence: string;
  preview?: React.ReactNode;
}) {
  return (
    <div className="home-page">
      <div className="wrap">
        <NavPill current={route} />
        <header className="soon-head">
          <span className="eb">❯ {name}</span>
          <h1 className="serif">{title}</h1>
          <p>{sentence}</p>
        </header>
        <section className="soon">
          <div className="soon-preview" aria-hidden="true" inert>
            {preview}
          </div>
          <div className="soon-note">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/complaining-cat.svg" alt="" width={72} height={72} />
            <p className="serif">Coming soon. I&apos;m building this one in the open.</p>
          </div>
        </section>
        <HomeFooter />
      </div>
    </div>
  );
}
