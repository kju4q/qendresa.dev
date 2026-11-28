import "@/app/home/home-page.css";
import NavPill from "./NavPill";
import HomeFooter from "./HomeFooter";

// Stand-in for a section whose real page lives on another branch, so the
// home links never 404. Replace the route's page.tsx when that branch merges.
export default function PlaceholderPage({
  route,
  name,
  title,
  sentence,
}: {
  route: string;
  name: string;
  title: string;
  sentence: string;
}) {
  return (
    <div className="home-page">
      <div className="wrap">
        <NavPill current={route} />
        <section className="hero placeholder">
          <div>
            <span className="eb">❯ {name}</span>
            <h1 className="serif">{title}</h1>
            <p>{sentence}</p>
            <p className="filling">This page is being filled. Check back soon.</p>
          </div>
        </section>
        <HomeFooter />
      </div>
    </div>
  );
}
