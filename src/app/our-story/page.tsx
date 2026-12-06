import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/page-hero";
import Photo from "@/components/photo";
import { Ornament } from "@/components/brand-elements";
import { photos } from "@/lib/cravory-content";

export const metadata: Metadata = {
  title: "Our Story | Cravory",
  description:
    "Discover the Cravory idea: generous food, warm hospitality, and time around the table.",
};

const values = [
  {
    number: "01",
    title: "Generosity",
    description:
      "A meal is better when there is something good to pass around.",
  },
  {
    number: "02",
    title: "Welcome",
    description:
      "Good company can be old friends, new faces, or whoever you bring.",
  },
  {
    number: "03",
    title: "Take your time",
    description:
      "There is always room to settle in, share another plate, and stay a little longer.",
  },
];

export default function OurStoryPage() {
  return (
    <main className="interior-page">
      <PageHero
        eyebrow="OUR STORY"
        title={
          <>
            Every table has a story.
            <br />
            <em>We saved you a seat.</em>
          </>
        }
        description="At Cravory, a meal is only the beginning: familiar comforts, something new to try, and good company that makes you stay a little longer."
        image={photos.cafe}
        imageAlt="A relaxed, warmly lit neighbourhood cafe"
      />

      <section className="story-editorial page-section">
        <figure className="story-editorial__photo">
          <Photo
            src={photos.tea}
            alt="A freshly poured cup of tea on a cafe table"
            className="story-editorial__image"
          />
          <figcaption>TAKE YOUR TIME</figcaption>
        </figure>
        <div className="story-editorial__copy">
          <Ornament />
          <p className="eyebrow">A PLACE TO COME TOGETHER</p>
          <h2>
            Good food is only
            <br />
            <em>part of the story.</em>
          </h2>
          <p>
            We bring generous cooking and warm hospitality to one
            neighbourhood table — yours, whenever you need it.
          </p>
          <p>
            Come for a favourite, stay for a new discovery, and make the
            evening your own. That is the feeling we want every Cravory table
            to hold.
          </p>
        </div>
      </section>

      <section className="story-values">
        <div className="story-values__inner">
          <p className="eyebrow eyebrow--light">WHAT MATTERS TO US</p>
          <h2>A few things we believe in.</h2>
          <div className="story-values__grid">
            {values.map((value) => (
              <article className="story-value" key={value.number}>
                <span>{value.number}</span>
                <h3>{value.title}</h3>
                <p>{value.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="story-closing page-section">
        <Photo
          src={photos.feast}
          alt="A generous meal arranged for sharing"
          className="story-closing__image"
        />
        <div>
          <p className="eyebrow">PULL UP A CHAIR</p>
          <h2>There is always room at the table.</h2>
          <Link className="outline-link" href="/menu">
            Explore the menu <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>
    </main>
  );
}
