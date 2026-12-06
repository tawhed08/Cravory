"use client";

import { useState, type FormEvent } from "react";
import {
  AdminEmptyState,
  AdminField,
  AdminPageHeading,
  AdminPanel,
  AdminTextArea,
  PreviewSaveButton,
} from "@/components/admin/admin-ui";
import { dishes, photos } from "@/lib/cravory-content";

const storyInitial = {
  heading: "Every table has a story. We saved you a seat.",
  intro:
    "At Cravory, a meal is only the beginning: familiar comforts, something new to try, and good company that makes you stay a little longer.",
  section:
    "We bring generous cooking and warm hospitality to one neighbourhood table — yours, whenever you need it.",
  image: photos.tea,
};

function PreviewMessage({ children }: { children: string }) {
  return <p className="admin-action-feedback" role="status">{children}</p>;
}

export function StoryEditor() {
  const [values, setValues] = useState(storyInitial);
  const [notice, setNotice] = useState("");

  const update = (key: keyof typeof storyInitial, value: string) =>
    setValues((current) => ({ ...current, [key]: value }));

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setNotice("Story preview updated in memory only. The public page is unchanged.");
  };

  return (
    <>
      <AdminPageHeading
        eyebrow="CONTENT · OUR STORY"
        title="Shape the story."
        description="Edit the words and image shown in the current story preview."
      />
      {notice ? <PreviewMessage>{notice}</PreviewMessage> : null}
      <AdminPanel
        title="Story content"
        description="Starting copy is taken from the existing public Our Story page."
      >
        <form className="admin-form-grid admin-form-grid--wide" onSubmit={submit}>
          <AdminField
            label="Story heading"
            name="story-heading"
            value={values.heading}
            onChange={(value) => update("heading", value)}
            required
          />
          <AdminTextArea
            label="Introduction"
            name="story-intro"
            value={values.intro}
            onChange={(value) => update("intro", value)}
            rows={3}
          />
          <AdminTextArea
            label="Section description"
            name="story-section"
            value={values.section}
            onChange={(value) => update("section", value)}
            rows={4}
          />
          <AdminField
            label="Image URL (preview only)"
            name="story-image"
            type="url"
            value={values.image}
            onChange={(value) => update("image", value)}
            required
          />
          <div className="admin-form-actions">
            <PreviewSaveButton />
          </div>
        </form>
      </AdminPanel>
      <div className="admin-content-footnote">
        Values and images are not published or saved. Persistent story sections
        and media management need a connected backend and storage service.
      </div>
    </>
  );
}

type Location = {
  id: string;
  name: string;
  address: string;
  phone: string;
  hours: string;
  mapUrl: string;
};

const emptyLocation = {
  name: "",
  address: "",
  phone: "",
  hours: "",
  mapUrl: "",
};

export function LocationsEditor() {
  const [locations, setLocations] = useState<Location[]>([]);
  const [form, setForm] = useState(emptyLocation);
  const [notice, setNotice] = useState("");

  const update = (key: keyof typeof emptyLocation, value: string) =>
    setForm((current) => ({ ...current, [key]: value }));

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLocations((current) => [...current, { ...form, id: `location-${Date.now()}` }]);
    setForm(emptyLocation);
    setNotice("Location added to this temporary preview only.");
  };

  return (
    <>
      <AdminPageHeading
        eyebrow="CONTENT · LOCATIONS"
        title="Your places, in one place."
        description="Add confirmed restaurant details for a future locations editor."
      />
      {notice ? <PreviewMessage>{notice}</PreviewMessage> : null}
      <div className="admin-two-column">
        <AdminPanel
          title="Location details"
          description="Only add details once they have been confirmed."
        >
          <form className="admin-form-grid" onSubmit={submit}>
            <AdminField label="Location name" name="location-name" value={form.name} onChange={(value) => update("name", value)} placeholder="Restaurant name" required />
            <AdminField label="Address" name="location-address" value={form.address} onChange={(value) => update("address", value)} placeholder="Confirmed street address" required />
            <AdminField label="Phone" name="location-phone" type="tel" value={form.phone} onChange={(value) => update("phone", value)} placeholder="Restaurant phone" />
            <AdminField label="Opening hours" name="location-hours" value={form.hours} onChange={(value) => update("hours", value)} placeholder="Confirmed opening hours" />
            <AdminField label="Map link" name="location-map" type="url" value={form.mapUrl} onChange={(value) => update("mapUrl", value)} placeholder="https://" />
            <div className="admin-form-actions">
              <button className="admin-button admin-button--primary" type="submit">Add to preview</button>
            </div>
          </form>
        </AdminPanel>
        <AdminPanel
          title="Location previews"
          description="No restaurant address has been supplied in the project."
        >
          {locations.length ? (
            <div className="admin-preview-list">
              {locations.map((location) => (
                <article key={location.id} className="admin-preview-list__item">
                  <div>
                    <h3>{location.name}</h3>
                    <p>{location.address}</p>
                    <small>{location.hours || "Opening hours not entered"}</small>
                  </div>
                  <button
                    className="admin-text-button admin-text-button--danger"
                    type="button"
                    onClick={() => setLocations((current) => current.filter((entry) => entry.id !== location.id))}
                  >
                    Remove
                  </button>
                </article>
              ))}
            </div>
          ) : (
            <AdminEmptyState
              title="No location details"
              description="Use the form to preview confirmed details. Nothing will be published or saved."
            />
          )}
        </AdminPanel>
      </div>
    </>
  );
}

type EventDraft = {
  id: string;
  title: string;
  description: string;
  date: string;
  image: string;
  published: boolean;
};

export function EventsEditor() {
  const [events, setEvents] = useState<EventDraft[]>([]);
  const [form, setForm] = useState({ title: "", description: "", date: "", image: "" });
  const [notice, setNotice] = useState("");

  const update = (key: keyof typeof form, value: string) =>
    setForm((current) => ({ ...current, [key]: value }));

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setEvents((current) => [
      ...current,
      { ...form, id: `event-${Date.now()}`, published: false },
    ]);
    setForm({ title: "", description: "", date: "", image: "" });
    setNotice("Event draft added to this temporary preview only.");
  };

  return (
    <>
      <AdminPageHeading
        eyebrow="CONTENT · WHAT’S ON"
        title="Make room for good things."
        description="Draft an event preview without inventing or publishing real experiences."
      />
      {notice ? <PreviewMessage>{notice}</PreviewMessage> : null}
      <div className="admin-two-column">
        <AdminPanel title="New event draft" description="No event details are currently available on the public site.">
          <form className="admin-form-grid" onSubmit={submit}>
            <AdminField label="Event title" name="event-title" value={form.title} onChange={(value) => update("title", value)} required />
            <AdminField label="Date" name="event-date" type="date" value={form.date} onChange={(value) => update("date", value)} required />
            <AdminTextArea label="Description" name="event-description" value={form.description} onChange={(value) => update("description", value)} rows={4} />
            <AdminField label="Image URL (preview only)" name="event-image" type="url" value={form.image} onChange={(value) => update("image", value)} placeholder="https://" />
            <div className="admin-form-actions">
              <button className="admin-button admin-button--primary" type="submit">Create draft</button>
            </div>
          </form>
        </AdminPanel>
        <AdminPanel title="Event drafts" description="Preview data is temporary and never appears on /whats-on.">
          {events.length ? (
            <div className="admin-preview-list">
              {events.map((event) => (
                <article key={event.id} className="admin-preview-list__item">
                  <div>
                    <span className={`admin-status-pill${event.published ? " admin-status-pill--active" : ""}`}>
                      {event.published ? "Preview published" : "Draft"}
                    </span>
                    <h3>{event.title}</h3>
                    <p>{event.date}</p>
                  </div>
                  <div className="admin-row-actions admin-row-actions--vertical">
                    <button className="admin-text-button" type="button" onClick={() => setEvents((current) => current.map((entry) => entry.id === event.id ? { ...entry, published: !entry.published } : entry))}>
                      {event.published ? "Unpublish" : "Publish preview"}
                    </button>
                    <button className="admin-text-button admin-text-button--danger" type="button" onClick={() => setEvents((current) => current.filter((entry) => entry.id !== event.id))}>
                      Delete
                    </button>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <AdminEmptyState
              title="No event drafts"
              description="There are no events in the project. Create an in-memory draft to preview this editor."
            />
          )}
        </AdminPanel>
      </div>
    </>
  );
}

export function ReservationsPreview() {
  return (
    <>
      <AdminPageHeading
        eyebrow="GUEST CARE · RESERVATIONS"
        title="Reservations."
        description="A future view of guest requests and booking status."
      />
      <div className="admin-stats-grid admin-stats-grid--compact">
        {["New requests", "Confirmed", "Upcoming"].map((label) => (
          <article className="admin-stat-card" key={label}>
            <div className="admin-stat-card__top"><span>{label}</span><span className="admin-stat-card__mark">—</span></div>
            <strong>Not connected</strong>
            <p>Reservation data is not available.</p>
          </article>
        ))}
      </div>
      <AdminPanel title="Reservation requests" description="Name, contact details, date, time, guests, and status will appear here after integration.">
        <AdminEmptyState
          title="No reservation inbox connected"
          description="The public booking form is currently frontend-only. It does not submit requests to a server or create records."
        />
      </AdminPanel>
    </>
  );
}

export function MessagesPreview() {
  return (
    <>
      <AdminPageHeading
        eyebrow="GUEST CARE · MESSAGES"
        title="A place for every hello."
        description="Contact messages will be available here after secure form storage is added."
      />
      <AdminPanel title="Contact messages" description="No messages are stored or tracked in this project.">
        <AdminEmptyState
          title="No message inbox connected"
          description="The public contact form is not connected to an email service or database, so no messages can appear here."
        />
      </AdminPanel>
    </>
  );
}

const homepageInitial = {
  heading: "Good things happen when we sit together.",
  description: "Where every craving finds its home.",
  image: photos.hero,
};

export function HomepageEditor() {
  const [values, setValues] = useState(homepageInitial);
  const [featured, setFeatured] = useState(() => dishes.slice(0, 3).map((dish) => dish.name));
  const [notice, setNotice] = useState("");

  const update = (key: keyof typeof homepageInitial, value: string) =>
    setValues((current) => ({ ...current, [key]: value }));

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setNotice("Homepage preview updated in memory only. The public homepage is unchanged.");
  };

  return (
    <>
      <AdminPageHeading
        eyebrow="WEBSITE · HOMEPAGE"
        title="Set the welcome."
        description="Preview existing hero copy and select featured sample dishes."
      />
      {notice ? <PreviewMessage>{notice}</PreviewMessage> : null}
      <AdminPanel title="Hero content" description="Values reflect the current homepage. The hero remains image-ready for a future video layer.">
        <form className="admin-form-grid admin-form-grid--wide" onSubmit={submit}>
          <AdminField label="Headline" name="homepage-heading" value={values.heading} onChange={(value) => update("heading", value)} required />
          <AdminTextArea label="Supporting copy" name="homepage-description" value={values.description} onChange={(value) => update("description", value)} rows={3} />
          <AdminField label="Hero image URL (preview only)" name="homepage-image" type="url" value={values.image} onChange={(value) => update("image", value)} required />
          <fieldset className="admin-featured-picker">
            <legend>Featured dish samples</legend>
            <p>These controls only affect this page’s temporary preview state.</p>
            {dishes.map((dish) => (
              <label key={dish.name}>
                <input
                  type="checkbox"
                  checked={featured.includes(dish.name)}
                  onChange={(event) => setFeatured((current) => event.target.checked ? [...current, dish.name] : current.filter((name) => name !== dish.name))}
                />
                <span>{dish.name}</span>
              </label>
            ))}
          </fieldset>
          <div className="admin-form-actions">
            <PreviewSaveButton />
          </div>
        </form>
      </AdminPanel>
    </>
  );
}

const settingsInitial = {
  logoUrl: "",
  address: "",
  phone: "",
  email: "",
  instagram: "",
  facebook: "",
  footerNote: "Where every craving finds its home.",
};

export function SettingsEditor() {
  const [values, setValues] = useState(settingsInitial);
  const [notice, setNotice] = useState("");

  const update = (key: keyof typeof settingsInitial, value: string) =>
    setValues((current) => ({ ...current, [key]: value }));

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setNotice("Settings preview updated in memory only. No site settings were saved.");
  };

  return (
    <>
      <AdminPageHeading
        eyebrow="WEBSITE · SITE SETTINGS"
        title="The details that tie it together."
        description="Manage the Cravory identity and contact fields in a future connected CMS."
      />
      {notice ? <PreviewMessage>{notice}</PreviewMessage> : null}
      <AdminPanel title="Restaurant details" description="Only known brand details are pre-filled. Unprovided contact details remain blank.">
        <form className="admin-form-grid admin-form-grid--wide" onSubmit={submit}>
          <AdminField label="Restaurant name" name="setting-name" value="Cravory" onChange={() => undefined} />
          <AdminField label="Tagline" name="setting-tagline" value="Where every craving finds its home." onChange={() => undefined} />
          <AdminField label="Logo image URL (optional)" name="setting-logo" type="url" value={values.logoUrl} onChange={(value) => update("logoUrl", value)} placeholder="Not provided" />
          <AdminField label="Address" name="setting-address" value={values.address} onChange={(value) => update("address", value)} placeholder="Not provided" />
          <AdminField label="Phone" name="setting-phone" type="tel" value={values.phone} onChange={(value) => update("phone", value)} placeholder="Not provided" />
          <AdminField label="Email" name="setting-email" type="email" value={values.email} onChange={(value) => update("email", value)} placeholder="Not provided" />
          <AdminField label="Instagram URL" name="setting-instagram" type="url" value={values.instagram} onChange={(value) => update("instagram", value)} placeholder="Not provided" />
          <AdminField label="Facebook URL" name="setting-facebook" type="url" value={values.facebook} onChange={(value) => update("facebook", value)} placeholder="Not provided" />
          <AdminTextArea label="Footer note" name="setting-footer" value={values.footerNote} onChange={(value) => update("footerNote", value)} rows={2} />
          <div className="admin-form-actions">
            <PreviewSaveButton />
          </div>
        </form>
      </AdminPanel>
    </>
  );
}
