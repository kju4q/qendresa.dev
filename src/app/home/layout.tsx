import "./home-page.css";

export default function HomeLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="home-page">
      <div className="wrap">{children}</div>
    </div>
  );
}
