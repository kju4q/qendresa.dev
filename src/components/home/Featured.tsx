import featured from "@/content/featured.json";

type FeaturedItem = {
  platform: string;
  title: string;
  description: string;
  href: string;
  icon: string;
  tone: "violet" | "rose" | "honey" | "moss";
};

export default function Featured() {
  return (
    <section className="sec">
      <div className="rule">
        <span className="eb">around the internet, the latest</span>
        <i />
      </div>
      <div className="boxes">
        {(featured as FeaturedItem[]).map((item) => (
          <a
            key={item.href}
            className="box"
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className={`ic ${item.tone}`} aria-hidden="true">
              {item.icon}
            </span>
            <span>
              <span className="pl">{item.platform}</span>
              <span className="serif t">{item.title}</span>
              <span className="d">{item.description}</span>
            </span>
            <span className="ar" aria-hidden="true">
              →
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}
