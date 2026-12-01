import ComingSoon from "@/components/home/ComingSoon";

export const metadata = { title: "Builds | Qendresa Hoti" };

export default function Page() {
  return (
    <ComingSoon
      route="/builds"
      name="builds"
      title="Builds"
      sentence="The things I'm building right now, each with a log of what ran and what broke."
    />
  );
}
