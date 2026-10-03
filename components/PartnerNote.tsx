import { partnerUrl, type PartnerNote as Note } from "@/lib/partner";

// Short callout linking to a complementary service on the main Top Tier site.
export default function PartnerNote({ note }: { note: Note }) {
  return (
    <p className="partner-note">
      <i className="far fa-circle-info" aria-hidden="true"></i>
      <span>
        {note.before}
        <a href={partnerUrl(note.path)} target="_blank" rel="noopener">
          {note.anchor}
        </a>
        {note.after}
      </span>
    </p>
  );
}
