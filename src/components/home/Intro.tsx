import Image from "next/image";
import Link from "next/link";

export default function Intro() {
  return (
    <header className="hero">
      <div>
        <span className="eb">❯ hi, I&apos;m Qendresa</span>
        <h1 className="serif">Built every day, shared as I go.</h1>
        <p>
          I&apos;m a software engineer, founder, and creator with nine years of
          experience building products and communities, and I believe everyone
          should get to be a builder. Most days you&apos;ll find me building
          something I got curious about, an agent, a tool, a tiny model on my
          laptop, then taking it apart to see why it worked, and I write it all
          down as I go because the figuring out is the part I like most.{" "}
          <b>
            That&apos;s what this site holds: the tools I&apos;m shipping, the
            hackathons I run, the prompts and skills I give away, and whatever
            has my attention this week.
          </b>
        </p>
        <div className="cta">
          {/* Not a link until /resources opens; disabled styling from the design system */}
          <span className="btn is-soon" aria-disabled="true">
            Resources, coming soon
          </span>
          <Link className="ghost" href="/">
            ❯ or start in the terminal
          </Link>
        </div>
      </div>
      <div className="photo">
        <Image
          src="/profile.jpeg"
          alt="Qendresa Hoti"
          fill
          priority
          sizes="(max-width: 820px) 200px, 420px"
        />
      </div>
    </header>
  );
}
