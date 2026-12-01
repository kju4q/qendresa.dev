import ComingSoon from "@/components/home/ComingSoon";

export const metadata = { title: "Writing | Qendresa Hoti" };

export default function Page() {
  return (
    <ComingSoon
      route="/writing"
      name="writing"
      title="Writing"
      sentence="The longer pieces: what changed how I think and how I work with AI, written slowly."
    />
  );
}
