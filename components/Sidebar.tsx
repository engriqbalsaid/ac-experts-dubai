import { site } from "@/lib/site";

type LinkItem = { href: string; label: string };

// Sidebar for service and area pages: a link list plus a call-to-action box.
export default function Sidebar({ title, links, current }: { title: string; links: LinkItem[]; current: string }) {
  return (
    <aside className="sidebar-area">
      <div className="widget widget_nav_menu">
        <h2 className="widget_title">{title}</h2>
        <ul className="menu">
          {links.map((l) => (
            <li key={l.href} className={l.href === current ? "current" : undefined}>
              <a href={l.href} aria-current={l.href === current ? "page" : undefined}>
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
      <div className="widget sidebar-cta">
        <h2 className="sidebar-cta_title">Need an AC technician?</h2>
        <p className="sidebar-cta_text">Call or WhatsApp us for a free quote and a fast visit anywhere in Dubai.</p>
        <a href={site.phoneHref} className="sidebar-cta_phone">
          <i className="fas fa-phone" aria-hidden="true"></i> {site.phone}
        </a>
        <a href={site.whatsapp} className="themeholy-btn btn-fw" target="_blank" rel="noopener noreferrer">
          WhatsApp Us
        </a>
      </div>
    </aside>
  );
}
