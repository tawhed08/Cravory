"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Photo from "./photo";
import { photos } from "@/lib/cravory-content";

export default function SiteFooter() {
  const pathname = usePathname();

  if (pathname.startsWith("/admin")) return null;

  return (
    <footer className="site-footer">
      <div className="footer-feature">
        <Photo
          src={photos.footer}
          alt="A welcoming restaurant ready for guests"
          className="footer-feature__image"
        />
        <div className="footer-signup">
          <p className="eyebrow">A NOTE FROM OUR TABLE</p>
          <h2>A little Cravory in your inbox.</h2>
          <p className="footer-signup__message">
            Newsletter sign-up is coming soon.
          </p>
          <label htmlFor="signup-location">SELECT YOUR LOCAL CRAVORY</label>
          <select id="signup-location" disabled defaultValue="">
            <option value="">Location details to be added</option>
          </select>
          <label className="footer-signup__consent">
            <input type="checkbox" disabled />
            <span>
              I’d like to hear about menus, gatherings, and good things
              happening at Cravory.
            </span>
          </label>
          <button type="button" disabled>
            Subscribe
          </button>
        </div>
      </div>

      <div className="footer-links">
        <div className="footer-links__visit">
          <div>
            <p className="eyebrow">VISIT US</p>
            <Link href="/locations">Find your Cravory</Link>
            <Link href="/menu">Menus</Link>
            <Link href="/book-a-table">Reservations</Link>
          </div>
          <div className="footer-links__large">
            <p className="eyebrow">GOOD TO KNOW</p>
            <Link href="/whats-on">What’s on</Link>
            <Link href="/our-story">Our story</Link>
            <Link href="/contact">Get in touch</Link>
          </div>
        </div>
        <div className="footer-links__column">
          <p className="eyebrow">CRAVORY</p>
          <Link href="/menu">The menu</Link>
          <Link href="/our-story">Our story</Link>
          <Link href="/locations">Locations</Link>
          <Link href="/whats-on">Gatherings</Link>
        </div>
        <div className="footer-links__column">
          <p className="eyebrow">SAY HELLO</p>
          <Link href="/contact">Contact us</Link>
          <Link href="/book-a-table">Book a table</Link>
          <span className="footer-links__note">
            Contact details are to be confirmed.
          </span>
        </div>
        <div className="footer-links__column">
          <p className="eyebrow">EXPLORE</p>
          <Link href="/whats-on">What’s on</Link>
          <Link href="/contact">Questions</Link>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="footer-bottom__social">
          <span className="eyebrow">A NEIGHBOURHOOD TABLE</span>
          <Link href="/our-story">Our story</Link>
          <Link href="/whats-on">What’s on</Link>
        </div>
        <div className="footer-bottom__fine">
          <span>© {new Date().getFullYear()} Cravory</span>
          <Link href="/#top">Back to the beginning ↑</Link>
        </div>
      </div>
    </footer>
  );
}
