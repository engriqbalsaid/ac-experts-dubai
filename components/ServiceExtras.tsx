import type { ReactNode } from "react";
import type { ExtraBlock } from "@/lib/services";

// Rich content blocks for a service page (icon cards, table, steps, photos,
// plain text). Body copy goes through the page's linker for internal links.
export default function ServiceExtras({
  blocks,
  link,
  textLink = link,
}: {
  blocks: ExtraBlock[];
  link: (text: string) => ReactNode;
  // Separate linker for the closing area paragraph, so every area gets its link.
  textLink?: (text: string) => ReactNode;
}) {
  return (
    <>
      {blocks.map((block) => (
        <section key={block.heading} className="detail-block">
          <h2 className="detail-title">{block.heading}</h2>
          {"intro" in block && block.intro && <p>{link(block.intro)}</p>}

          {block.type === "cards" && (
            <div className="info-grid">
              {block.items.map((item) => (
                <div className="info-card" key={item.title}>
                  <span className="info-card_icon" aria-hidden="true">
                    <i className={`fas ${item.icon}`}></i>
                  </span>
                  <h3 className="info-card_title">{item.title}</h3>
                  <p className="info-card_text">{item.text}</p>
                </div>
              ))}
            </div>
          )}

          {block.type === "table" && (
            <div className="detail-table_wrap">
              <table className="detail-table">
                <caption className="visually-hidden">{block.caption}</caption>
                <thead>
                  <tr>
                    {block.columns.map((c) => (
                      <th scope="col" key={c}>
                        {c}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {block.rows.map((row) => (
                    <tr key={row[0]}>
                      {row.map((cell, i) =>
                        i === 0 ? (
                          <th scope="row" key={i}>
                            {cell}
                          </th>
                        ) : (
                          <td key={i}>{link(cell)}</td>
                        ),
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {block.type === "steps" && (
            <ol className="step-list">
              {block.items.map((item) => (
                <li key={item.title}>
                  <h3 className="step-list_title">{item.title}</h3>
                  <p>{link(item.text)}</p>
                </li>
              ))}
            </ol>
          )}

          {block.type === "gallery" && (
            <div className="detail-gallery">
              {block.images.map((img) => (
                <figure key={img.src}>
                  <img src={img.src} alt={img.alt} width={img.width} height={img.height} loading="lazy" decoding="async" />
                  <figcaption>{img.caption}</figcaption>
                </figure>
              ))}
            </div>
          )}

          {block.type === "subsections" &&
            block.items.map((item) => (
              <div className="detail-subsection" key={item.title}>
                <h3 className="step-list_title">{item.title}</h3>
                <p>
                  {link(item.text)}
                  {item.href && (
                    <>
                      {" "}
                      <a href={item.href} className="inline-link">
                        {item.linkText ?? item.title}
                      </a>
                    </>
                  )}
                </p>
              </div>
            ))}

          {block.type === "text" && block.body.map((p, i) => <p key={i}>{textLink(p)}</p>)}
        </section>
      ))}
    </>
  );
}
