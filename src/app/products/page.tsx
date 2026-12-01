import ComingSoon from "@/components/home/ComingSoon";

export const metadata = { title: "Products | Qendresa Hoti" };

export default function Page() {
  return (
    <ComingSoon
      route="/products"
      name="products"
      title="Products"
      sentence="The parts of my setup that took the longest to get right, packaged small enough to install."
    />
  );
}
