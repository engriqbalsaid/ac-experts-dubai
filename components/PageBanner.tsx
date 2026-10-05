import JsonLd, { breadcrumbSchema } from "@/components/JsonLd";

type Crumb = { name: string; href: string };

// Inner-page header: background image, the page's <h1>, and a breadcrumb trail
// (also emitted as BreadcrumbList structured data).
export default function PageBanner({
  title,
  crumbs,
  image = "/assets/img/hero/hero_bg_2_2.webp",
}: {
  title: string;
  crumbs: Crumb[];
  image?: string;
}) {
  const trail = [{ name: "Home", href: "/" }, ...crumbs];
  return (
    <div className="breadcumb-wrapper background-image page-banner" style={{ backgroundImage: `url(${image})` }}>
      <JsonLd data={{ "@context": "https://schema.org", ...breadcrumbSchema(trail) }} />
      <div className="container">
        <div className="breadcumb-content">
          <h1 className="breadcumb-title">{title}</h1>
          <nav aria-label="Breadcrumb">
            <ul className="breadcumb-menu">
              {trail.map((c, i) =>
                i === trail.length - 1 ? (
                  <li key={c.href} aria-current="page">
                    {c.name}
                  </li>
                ) : (
                  <li key={c.href}>
                    <a href={c.href}>{c.name}</a>
                  </li>
                ),
              )}
            </ul>
          </nav>
        </div>
      </div>
    </div>
  );
}
