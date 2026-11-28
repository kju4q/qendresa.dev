import PlaceholderPage from "@/components/home/PlaceholderPage";

export const metadata = { title: "Builds | Qendresa Hoti" };

export default function Page() {
  return (
    <PlaceholderPage
      route="/builds"
      name="builds"
      title="Builds"
      sentence="The things I am building right now, each with a log of what ran and what broke."
    />
  );
}
