import NavPill from "@/components/home/NavPill";
import Intro from "@/components/home/Intro";
import GoalsGraph from "@/components/home/GoalsGraph";
import Doors from "@/components/home/Doors";
import Featured from "@/components/home/Featured";
import NewsletterBlock from "@/components/home/NewsletterBlock";
import HomeFooter from "@/components/home/HomeFooter";

// Re-render hourly so the goals graph and the footer year follow the calendar
export const revalidate = 3600;

export default function HomePage() {
  return (
    // Plain wrapper: Next skips scroll restoration when a segment starts with a sticky element
    <div>
      <NavPill current="/home" />
      <Intro />
      <GoalsGraph />
      <Doors />
      <Featured />
      <NewsletterBlock />
      <HomeFooter />
    </div>
  );
}
