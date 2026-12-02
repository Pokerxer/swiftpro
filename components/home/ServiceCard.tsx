import Link from "next/link";
import type { Service } from "@/types";
import Chevron from "./Chevron";
import ServiceArt, { artFor } from "./ServiceArt";

/**
 * Glass card for one service: looping motion graphic, title, summary, first few features.
 * The title link stretches over the whole card, so the card is one tap target with a short link name.
 * Tilt + spotlight come from FxEffects (.tilt).
 */
export default function ServiceCard({ service, index = 0, maxFeatures = 4, moreLabel = "See details" }: { service: Service; index?: number; maxFeatures?: number; moreLabel?: string }) {
  const features = (service.features ?? []).slice(0, maxFeatures);
  return (
    <article className="svc tilt reveal" style={{ "--d": index } as React.CSSProperties}>
      <ServiceArt kind={artFor(service)} uid={`svc-${service.slug}`} />
      <div className="svc-body">
        <h3>
          <Link className="stretch" href={`/services/${service.slug}`}>{service.title}</Link>
        </h3>
        <p>{service.shortDescription}</p>
        {features.length > 0 && (
          <ul className="chips" aria-label={`Included in ${service.title}`}>
            {features.map((f) => <li key={f}>{f}</li>)}
          </ul>
        )}
        <span className="more" aria-hidden="true">{moreLabel} <Chevron /></span>
      </div>
    </article>
  );
}
