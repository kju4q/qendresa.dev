import PlaceholderPage from "@/components/home/PlaceholderPage";

export const metadata = { title: "Resources | Qendresa Hoti" };

export default function Page() {
  return (
    <PlaceholderPage
      route="/resources"
      name="resources"
      title="Free resources"
      sentence="Everything I build to make my own work with AI easier, written up so you can use it the same day: prompts I run before I start, skills that install into whichever agent you work with, and the setups behind them."
    />
  );
}
