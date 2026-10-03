// Small shared building blocks that follow the theme's markup.

// Decorative spinning icon used in every eyebrow label; empty alt on purpose.
export const TitleShape = () => <img className="spin" src="/assets/img/theme-img/title_shape_2.svg" alt="" />;

export function SectionTitle({
  sub,
  title,
  id,
  center = false,
  className = "",
}: {
  sub: string;
  title: React.ReactNode;
  id?: string;
  center?: boolean;
  className?: string;
}) {
  return (
    <div className={`title-area${center ? " text-center" : ""} ${className}`.trim()}>
      <span className="sub-title">
        <TitleShape />
        {sub}
      </span>
      <h2 className="sec-title" id={id}>
        {title}
      </h2>
    </div>
  );
}

export function ContactInfo({ icon, label, href, value }: { icon: string; label: string; href: string; value: string }) {
  return (
    <div className="header-info">
      <div className="icon-btn">
        <i className={`fas ${icon}`} aria-hidden="true"></i>
      </div>
      <div className="media-body">
        <span className="header-info_label">{label}</span>
        <a href={href} className="header-info_link">
          {value}
        </a>
      </div>
    </div>
  );
}
