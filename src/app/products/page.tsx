import PlaceholderPage from "@/components/home/PlaceholderPage";

export const metadata = { title: "Products | Qendresa Hoti" };

export default function Page() {
  return (
    <PlaceholderPage
      route="/products"
      name="products"
      title="Products"
      sentence="The pieces of my setup that took the longest to get right, put together properly so you don't have to repeat the months it took me: tested on my own projects first, kept small enough to install, and made to be something you'll actually use, not something you buy and forget."
    />
  );
}
