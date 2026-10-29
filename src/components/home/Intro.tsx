import Image from "next/image";
import Link from "next/link";

export default function Intro() {
  return (
    <header className="hero">
      <div>
        <span className="eb">❯ hi, I&apos;m Qendresa</span>
        <h1 className="serif">Start building, technical or not.</h1>
        <p>
          I&apos;m a software engineer, founder, and creator with nine years of
          experience building products and communities, and I believe everyone
          should get to be a builder, which is why I build with Claude Code and
          Codex every day and post what runs, what goes sideways, and what would
          make your work easier.{" "}
          <b>
            That&apos;s what connects the tools I ship, the hackathons I run, and
            the prompts and skills I give away here.
          </b>
        </p>
        <div className="cta">
          <Link className="btn" href="/resources">
            Open the resources
          </Link>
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
