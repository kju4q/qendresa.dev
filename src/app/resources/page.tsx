import "./resources.css";
import ComingSoon from "@/components/home/ComingSoon";
import ResourceLibrary, { type Resource } from "@/components/resources/ResourceLibrary";
import resources from "@/content/resources.json";

export const metadata = { title: "Resources | Qendresa Hoti" };

// The library is built but not public yet: it renders only as the blurred,
// inert preview behind the coming-soon note
export default function ResourcesPage() {
  return (
    <ComingSoon
      route="/resources"
      name="resources"
      title="Free resources"
      sentence="The prompts, skills and setups I run on my own projects, written up so you can use them the same day."
      preview={<ResourceLibrary items={resources as Resource[]} />}
    />
  );
}
