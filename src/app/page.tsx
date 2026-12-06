"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Arrow, Ornament } from "@/components/brand-elements";
import Photo from "@/components/photo";
import { dishes, photos, promoCards } from "@/lib/cravory-content";

export default function Home() {
  const [dishPosition, setDishPosition] = useState({ index: 0, maxIndex: 0 });
  const dishTrack = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = dishTrack.current;
    if (!track) return;

    const updateDishPosition = () => {
      const firstCard = track.querySelector<HTMLElement>(".dish-card");
      if (!firstCard) return;

      const gap = Number.parseFloat(window.getComputedStyle(track).columnGap) || 0;
      const stride = firstCard.getBoundingClientRect().width + gap;
      const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
      const maxIndex = stride > 0 ? Math.ceil(maxScroll / stride) : 0;
      const index = Math.min(
        maxIndex,
        Math.max(0, Math.round(track.scrollLeft / stride)),
      );

      setDishPosition((position) =>
        position.index === index && position.maxIndex === maxIndex
          ? position
          : { index, maxIndex },
      );
    };

    track.addEventListener("scroll", updateDishPosition, { passive: true });
    window.addEventListener("resize", updateDishPosition, { passive: true });
    updateDishPosition();

    return () => {
      track.removeEventListener("scroll", updateDishPosition);
      window.removeEventListener("resize", updateDishPosition);
    };
  }, []);

  const scrollDishes = (direction: -1 | 1) => {
    const track = dishTrack.current;
    if (!track) return;

    const firstCard = track.querySelector<HTMLElement>(".dish-card");
    if (!firstCard) return;

    const gap = Number.parseFloat(window.getComputedStyle(track).columnGap) || 0;
    const stride = firstCard.getBoundingClientRect().width + gap;
    const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
    const maxIndex = stride > 0 ? Math.ceil(maxScroll / stride) : 0;
    const currentIndex = Math.round(track.scrollLeft / stride);
    const targetIndex = Math.min(
      maxIndex,
      Math.max(0, currentIndex + direction),
    );

    track.scrollTo({
      left: Math.min(maxScroll, targetIndex * stride),
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
    });
  };

  return (
    <>
      <div className="opening" id="top">
        <section className="opening__hero" aria-labelledby="opening-title">
          <div className="opening__media">
            <Image
              src={photos.hero}
              alt="A warmly lit restaurant, ready for a lively evening"
              fill
              sizes="100vw"
              unoptimized
              loading="eager"
              fetchPriority="high"
              className="opening__image"
            />
          </div>
          <div className="opening__shade" />
          <div className="opening__copy">
            <p className="eyebrow eyebrow--light">A TABLE FOR EVERY OCCASION</p>
            <h1 id="opening-title">
              Good things happen
              <br />
              when we <em>sit together.</em>
            </h1>
            <p>Where every craving finds its home.</p>
          </div>
          <span className="opening__caption">CRAVORY · MADE FOR SHARING</span>
        </section>
      </div>

      <main>
        <section className="promos" aria-labelledby="promos-title">
          <Ornament />
          <p className="eyebrow">COME FOR THE FOOD. STAY FOR EVERYTHING.</p>
          <h2 id="promos-title">A little more to love at Cravory</h2>
          <div className="promo-grid">
            {promoCards.map((card) => (
              <Link className="promo-card" href={card.href} key={card.title}>
                <Photo
                  src={card.image}
                  alt={card.alt}
                  className="promo-card__image"
                />
                <span className="promo-card__label">
                  <span>{card.title}</span>
                  <em>{card.note}</em>
                  <Arrow />
                </span>
              </Link>
            ))}
          </div>
        </section>

        <section className="feature-section" id="experience">
          <div className="feature-section__copy">
            <Ornament />
            <p className="eyebrow">GATHER AROUND</p>
            <h2>
              The sort of feast
              <br />
              <em>that brings us closer.</em>
            </h2>
            <p>
              Fill the table with the dishes you love and the people you
              never tire of. There’s always something good to pass around —
              and time to enjoy it.
            </p>
            <p className="feature-section__note">
              Seasonal menu details and pricing are placeholders.
            </p>
            <Link className="outline-link" href="/book-a-table">
              Join us for a meal <Arrow />
            </Link>
          </div>
          <div className="feature-section__photos">
            <figure className="framed-photo feature-section__hero-photo">
              <Photo
                src={photos.feast}
                alt="A hearty shared feast at the centre of a table"
                className="feature-section__image"
              />
              <figcaption>ABOVE: A feast made for passing around</figcaption>
            </figure>
            <figure className="framed-photo feature-section__small-photo">
              <Photo
                src={photos.greens}
                alt="A fresh bowl of seasonal greens"
                className="feature-section__small-image"
              />
              <figcaption>FRESH FROM THE MARKET</figcaption>
            </figure>
            <figure className="framed-photo feature-section__small-photo">
              <Photo
                src={photos.dessert}
                alt="A sweet finish to a shared meal"
                className="feature-section__small-image"
              />
              <figcaption>SAVE A LITTLE ROOM</figcaption>
            </figure>
          </div>
        </section>

        <section className="dish-feature">
          <figure className="framed-photo dish-feature__photo">
            <Photo
              src={photos.bread}
              alt="Freshly baked bread served warm at the table"
              className="dish-feature__image"
            />
            <figcaption>ABOVE: Made fresh, meant to be shared</figcaption>
          </figure>
          <div className="dish-feature__copy">
            <Ornament />
            <p className="eyebrow">A CRAVORY FAVOURITE</p>
            <h2>
              Pass the bread.
              <br />
              <em>Pour another cup.</em>
            </h2>
            <p>
              Some of the best things are simple: something warm from the
              oven, a cup poured just right, and nowhere else you need to be.
            </p>
            <p className="dish-feature__note">
              Our menu changes with the season. Ask us what’s fresh today.
            </p>
            <Link className="outline-link" href="/menu">
              Find your next favourite <Arrow />
            </Link>
          </div>
        </section>

        <section className="featured-section" id="featured">
          <div className="featured-section__heading">
            <div>
              <p className="eyebrow">A FEW THINGS WE LOVE TO MAKE</p>
              <h2>On the table at Cravory</h2>
              <p>
                Sample dishes and price placeholders. Your final menu can
                take their place.
              </p>
            </div>
            <Link className="outline-link featured-section__link" href="/book-a-table">
              Book a table <Arrow />
            </Link>
          </div>
          <div
            className="dish-carousel"
            role="region"
            aria-label="Featured dishes"
            aria-roledescription="carousel"
          >
            <button
              className="carousel-arrow carousel-arrow--previous"
              type="button"
              aria-label="Show previous dishes"
              onClick={() => scrollDishes(-1)}
              disabled={dishPosition.index === 0}
            >
              <Arrow direction="left" />
            </button>
            <div className="dish-carousel__track" ref={dishTrack}>
              {dishes.map((dish, index) => (
                <article className="dish-card" key={dish.name}>
                  <div className="dish-card__image-frame">
                    <Image
                      src={dish.image}
                      alt={dish.alt}
                      fill
                      sizes="(max-width: 640px) 60vw, 220px"
                      unoptimized
                      className="dish-card__image"
                    />
                    <span className="dish-card__index">0{index + 1}</span>
                  </div>
                  <div className="dish-card__copy">
                    <p className="eyebrow">{dish.category}</p>
                    <div className="dish-card__title">
                      <h3>{dish.name}</h3>
                      <span aria-label="Price placeholder">{dish.price}</span>
                    </div>
                    <p className="dish-card__description">{dish.description}</p>
                  </div>
                </article>
              ))}
            </div>
            <button
              className="carousel-arrow carousel-arrow--next"
              type="button"
              aria-label="Show more dishes"
              onClick={() => scrollDishes(1)}
              disabled={dishPosition.index >= dishPosition.maxIndex}
            >
              <Arrow />
            </button>
          </div>
        </section>

        <section className="closing-image" id="closing-cta">
          <Photo
            src={photos.closing}
            alt="A warmly lit dining room ready to welcome the evening"
            className="closing-image__photo"
          />
          <div className="closing-image__shade" />
          <div className="closing-image__copy">
            <Ornament />
            <p className="eyebrow eyebrow--light">FIND YOUR NEIGHBOURHOOD TABLE</p>
            <h2>
              Come hungry.
              <br />
              Leave <em>feeling at home.</em>
            </h2>
            <p className="closing-image__description">
              Find your local Cravory and settle in for something good.
            </p>
            <Link className="light-link" href="/locations">
              Find your Cravory <Arrow />
            </Link>
          </div>
        </section>

        <section className="menu-story" id="menu">
          <div className="menu-story__copy">
            <Ornament />
            <p className="eyebrow">FRESH FROM OUR KITCHEN</p>
            <h2>
              Good food,
              <br />
              <em>shared generously.</em>
            </h2>
            <p>
              A menu inspired by the things we love to eat: comforting
              favourites, market-fresh plates, and little surprises that
              bring everyone to the table.
            </p>
            <p>
              Made with care, served with a smile, and always better when
              there’s enough to share.
            </p>
            <Link className="outline-link" href="/menu">
              See a few favourites <Arrow />
            </Link>
          </div>
          <div className="menu-story__collage">
            <figure className="framed-photo menu-story__main">
              <Photo
                src={photos.feast}
                alt="A generous meal arranged for sharing"
                className="menu-story__main-image"
              />
              <figcaption>ABOVE: Made for the middle of the table</figcaption>
            </figure>
            <figure className="framed-photo menu-story__small menu-story__small--left">
              <Photo
                src={photos.smallPlates}
                alt="Freshly prepared seasonal plates"
                className="menu-story__small-image"
              />
              <figcaption>FROM THE KITCHEN</figcaption>
            </figure>
            <figure className="framed-photo menu-story__small menu-story__small--right">
              <Photo
                src={photos.bread}
                alt="Warm bread fresh from the oven"
                className="menu-story__small-image"
              />
              <figcaption>WARM FROM THE OVEN</figcaption>
            </figure>
          </div>
        </section>

        <section className="intro-section" id="explore">
          <Ornament />
          <p className="eyebrow">OUR STORY</p>
          <h2>
            Every table has a story.
            <br />
            <em>We saved you a seat.</em>
          </h2>
          <div className="story-grid" id="story">
            <figure className="framed-photo story-grid__main">
              <Photo
                src={photos.cafe}
                alt="The relaxed warmth of a neighbourhood café"
                className="story-grid__image"
              />
              <figcaption>ABOVE: A little corner of Cravory</figcaption>
            </figure>
            <div className="story-grid__copy">
              <p>
                At Cravory, a meal is only the beginning. It’s the familiar
                comfort of your favourite plate, the pleasure of trying
                something new, and the good company that makes you stay a
                little longer.
              </p>
              <p>
                We bring generous cooking and warm hospitality to one
                neighbourhood table — yours, whenever you need it.
              </p>
            </div>
            <figure className="framed-photo story-grid__detail">
              <Photo
                src={photos.tea}
                alt="A freshly poured cup of tea on a café table"
                className="story-grid__detail-image"
              />
              <figcaption>RIGHT: Take your time</figcaption>
            </figure>
          </div>
        </section>

        <section className="locations-section" id="locations" aria-labelledby="locations-title">
          <div className="locations-section__copy">
            <Ornament />
            <p className="eyebrow">COME FIND US</p>
            <h2 id="locations-title">
              A table in your
              <br />
              <em>neighbourhood.</em>
            </h2>
            <p>
              Come as you are, bring whoever you love, and let us take care of
              the rest.
            </p>
            <Link className="outline-link" href="/locations">
              Find your Cravory <Arrow />
            </Link>
          </div>
          <figure className="framed-photo locations-section__photo">
            <Photo
              src={photos.table}
              alt="A warmly lit restaurant dining room ready to welcome guests"
              className="locations-section__image"
            />
          </figure>
        </section>
      </main>
    </>
  );
}
