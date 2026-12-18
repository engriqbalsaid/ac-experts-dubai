import type { Service } from "@/lib/services";
import { imgSize } from "@/lib/image-sizes";

// Same card design as the home page services slider, as a link to the service page.
export default function ServiceCard({ service, index, headingLevel = "h3" }: { service: Service; index: number; headingLevel?: "h2" | "h3" }) {
  const Heading = headingLevel;
  const href = `/services/${service.slug}`;
  return (
    <div
      className="service-box background-image h-100"
      style={{ backgroundImage: `url(/assets/img/service/service_box_${(index % 4) + 1}.webp)` }}
    >
      <div className="service-box_icon">
        <img src={`/assets/img/icon/${service.icon}`} {...imgSize(`/assets/img/icon/${service.icon}`)} alt={`${service.name} icon`} loading="lazy" />
      </div>
      <Heading className="box-title">
        <a href={href}>{service.name}</a>
      </Heading>
      <p className="service-box_text">{service.cardText}</p>
      <a href={href} className="themeholy-btn">
                          Learn More<span className="visually-hidden"> about {service.name}</span>
                        </a>
    </div>
  );
}
