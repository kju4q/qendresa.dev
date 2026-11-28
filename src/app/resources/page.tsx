import "@/app/home/home-page.css";
import "./resources.css";
import NavPill from "@/components/home/NavPill";
import HomeFooter from "@/components/home/HomeFooter";
import ResourceLibrary, { type Resource } from "@/components/resources/ResourceLibrary";
import resources from "@/content/resources.json";

export const metadata = { title: "Resources | Qendresa Hoti" };

export default function ResourcesPage() {
  return (
    <div className="home-page">
      <div className="wrap">
        <NavPill current="/resources" />
        <header className="rhead">
          <span className="eb">❯ resources</span>
          <h1 className="serif">The library</h1>
          <p>
            Everything I build to make my own work with AI easier, kept here so
            you can use it the same day: the prompts I run before I start, the
            skills that install into whichever agent you work with, the
            checklists I go through before I trust anything, and the setups
            behind all of it. Each one was run on my own projects first, and
            each one is free.
          </p>
        </header>
        <ResourceLibrary items={resources as Resource[]} />
        <HomeFooter />
      </div>
    </div>
  );
}
