import Link from "next/link";

const doors = [
  {
    tone: "a",
    href: "/resources",
    title: "Free resources",
    body: "Everything I build to make my own work with AI easier, written up so you can use it the same day: prompts I run before I start, skills that install into whichever agent you work with, and the setups behind them. I give these away because the fastest way to make more builders is to share what already works.",
    go: "Browse →",
  },
  {
    tone: "b",
    href: "/products",
    title: "Products",
    body: "The pieces of my setup that took the longest to get right, put together properly so you don't have to repeat the months it took me: tested on my own projects first, kept small enough to install, and made to be something you'll actually use, not something you buy and forget.",
    go: "See what's there →",
  },
  {
    tone: "c",
    href: "/writing",
    title: "Writing",
    body: "Some things don't fit in a ninety-second video: what changed how I think, what got me to where I am now, the parts of working with AI that need more than a caption. This is where I slow down and write them out, so you can read them at your own pace and come back to them.",
    go: "Read →",
  },
];

export default function Doors() {
  return (
    <section className="sec">
      <span className="eb">three doors</span>
      <h2 className="serif">Pick what you came for.</h2>
      <div className="doors">
        {doors.map((door) => (
          <Link key={door.href} className={`door ${door.tone}`} href={door.href}>
            <h3 className="serif">{door.title}</h3>
            <p>{door.body}</p>
            <span className="go">{door.go}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
