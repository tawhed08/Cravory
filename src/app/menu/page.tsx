import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/page-hero";
import Photo from "@/components/photo";
import { Arrow } from "@/components/brand-elements";
import { dishes, photos } from "@/lib/cravory-content";

export const metadata: Metadata = {
  title: "Menu | Cravory",
  description:
    "Explore Cravory's sample dishes. Final menu items and prices are still to be confirmed.",
};

export default function MenuPage() {
  return (
    <main className="interior-page">
      <PageHero
        eyebrow="FRESH FROM OUR KITCHEN"
        title={
          <>
            Good food,
            <br />
            <em>shared generously.</em>
          </>
        }
        description="Comforting favourites, market-fresh plates, and little surprises that bring everyone to the table."
        image={photos.smallPlates}
        imageAlt="A colourful selection of small plates to share"
      />

      <section className="menu-page-content page-section">
        <div className="menu-page-note" role="note">
          <p className="eyebrow">SAMPLE MENU</p>
          <p>
            Dish names and descriptions below are sample copy from the
            homepage. Please confirm the final menu and prices before
            publishing; prices are intentionally left blank.
          </p>
        </div>

        <div className="menu-page-list">
          {dishes.map((dish, index) => (
            <article className="menu-page-item" key={dish.name}>
              <div className="menu-page-item__photo">
                <Photo
                  src={dish.image}
                  alt={dish.alt}
                  className="menu-page-item__image"
                />
              </div>
              <div className="menu-page-item__copy">
                <p className="eyebrow">{dish.category}</p>
                <div className="menu-page-item__title">
                  <h2>{dish.name}</h2>
                  <span aria-label="Price to be confirmed">{dish.price}</span>
                </div>
                <p>{dish.description}</p>
                <small>Price to be confirmed</small>
              </div>
              <span className="menu-page-item__number" aria-hidden="true">
                0{index + 1}
              </span>
            </article>
          ))}
        </div>

        <div className="menu-page-cta">
          <p className="eyebrow">SAVE YOURSELF A SEAT</p>
          <h2>Make a little time for something good.</h2>
          <Link className="outline-link" href="/book-a-table">
            Book a table <Arrow />
          </Link>
        </div>
      </section>
    </main>
  );
}
