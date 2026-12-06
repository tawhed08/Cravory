import type { ReactNode } from "react";
import { Ornament } from "./brand-elements";
import Photo from "./photo";

type PageHeroProps = {
  eyebrow: string;
  title: ReactNode;
  description: string;
  image: string;
  imageAlt: string;
};

export default function PageHero({
  eyebrow,
  title,
  description,
  image,
  imageAlt,
}: PageHeroProps) {
  return (
    <section className="page-hero" aria-labelledby="page-hero-title">
      <div className="page-hero__copy">
        <Ornament />
        <p className="eyebrow">{eyebrow}</p>
        <h1 id="page-hero-title">{title}</h1>
        <p className="page-hero__description">{description}</p>
      </div>
      <figure className="page-hero__photo">
        <Photo src={image} alt={imageAlt} className="page-hero__image" />
        <figcaption>CRAVORY · MADE FOR SHARING</figcaption>
      </figure>
    </section>
  );
}
