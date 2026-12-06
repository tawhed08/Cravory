"use client";

import { useState, type FormEvent } from "react";
import {
  AdminPageHeading,
  AdminPanel,
  AdminField,
  AdminTextArea,
} from "@/components/admin/admin-ui";
import { dishes } from "@/lib/cravory-content";

type MenuDish = {
  id: string;
  name: string;
  description: string;
  price: string;
  image: string;
  category: string;
  featured: boolean;
  available: boolean;
};

const initialItems: MenuDish[] = dishes.map((dish, index) => ({
  id: `existing-${index}`,
  name: dish.name,
  description: dish.description,
  price: dish.price,
  image: dish.image,
  category: dish.category,
  featured: index < 3,
  available: true,
}));

const blankDish = (): Omit<MenuDish, "id"> => ({
  name: "",
  description: "",
  price: "$—",
  image: "",
  category: "",
  featured: false,
  available: true,
});

export default function MenuManagerPage() {
  const [items, setItems] = useState(initialItems);
  const [categories, setCategories] = useState(() =>
    [...new Set(dishes.map((dish) => dish.category))],
  );
  const [form, setForm] = useState(blankDish);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [newCategory, setNewCategory] = useState("");
  const [editingCategory, setEditingCategory] = useState<string | null>(null);
  const [categoryDraft, setCategoryDraft] = useState("");
  const [notice, setNotice] = useState("");

  const updateForm = (key: keyof Omit<MenuDish, "id">, value: string | boolean) =>
    setForm((current) => ({ ...current, [key]: value }));

  const resetForm = () => {
    setEditingId(null);
    setForm(blankDish());
  };

  const saveDish = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const savedDish: MenuDish = {
      ...form,
      id: editingId ?? `preview-${Date.now()}`,
      category: form.category || categories[0] || "UNCATEGORIZED",
    };

    setItems((current) =>
      editingId
        ? current.map((item) => (item.id === editingId ? savedDish : item))
        : [...current, savedDish],
    );
    setNotice("Temporary preview updated. The public menu is unchanged.");
    resetForm();
  };

  const editDish = (item: MenuDish) => {
    setEditingId(item.id);
    setForm({
      name: item.name,
      description: item.description,
      price: item.price,
      image: item.image,
      category: item.category,
      featured: item.featured,
      available: item.available,
    });
    setNotice("");
  };

  const addCategory = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const name = newCategory.trim();
    if (!name || categories.some((category) => category.toLowerCase() === name.toLowerCase())) {
      return;
    }
    setCategories((current) => [...current, name]);
    setNewCategory("");
    setNotice("Category added to this temporary preview only.");
  };

  const saveCategory = (event: FormEvent<HTMLFormElement>, oldName: string) => {
    event.preventDefault();
    const name = categoryDraft.trim();
    if (!name || categories.some((category) => category !== oldName && category.toLowerCase() === name.toLowerCase())) {
      return;
    }
    setCategories((current) => current.map((category) => category === oldName ? name : category));
    setItems((current) => current.map((item) => item.category === oldName ? { ...item, category: name } : item));
    setEditingCategory(null);
    setNotice("Category renamed in this temporary preview only.");
  };

  return (
    <>
      <AdminPageHeading
        eyebrow="CONTENT · MENU"
        title="Menu management"
        description="Arrange dishes and categories for a future connected menu."
        action={
          <span className="admin-tag">
            {items.length} preview {items.length === 1 ? "item" : "items"}
          </span>
        }
      />

      <div className="admin-inline-note">
        These starting dishes are the current static homepage samples. Edits
        below are in-memory only and do not update the public /menu page.
      </div>
      {notice ? <p className="admin-action-feedback" role="status">{notice}</p> : null}

      <div className="admin-menu-grid">
        <AdminPanel
          title="Categories"
          description="Rename or organize menu groupings."
          className="admin-menu-categories"
        >
          <form className="admin-inline-form" onSubmit={addCategory}>
            <label className="admin-field">
              <span>New category</span>
              <input
                value={newCategory}
                onChange={(event) => setNewCategory(event.target.value)}
                placeholder="e.g. FROM THE OVEN"
                required
              />
            </label>
            <button className="admin-button admin-button--secondary" type="submit">
              Add
            </button>
          </form>
          <ul className="admin-category-list">
            {categories.map((category) => {
              const isUsed = items.some((item) => item.category === category);
              return (
                <li key={category}>
                  {editingCategory === category ? (
                    <form
                      className="admin-category-edit"
                      onSubmit={(event) => saveCategory(event, category)}
                    >
                      <input
                        aria-label={`Rename ${category}`}
                        value={categoryDraft}
                        onChange={(event) => setCategoryDraft(event.target.value)}
                        required
                      />
                      <button className="admin-text-button" type="submit">Save</button>
                      <button
                        className="admin-text-button"
                        type="button"
                        onClick={() => setEditingCategory(null)}
                      >
                        Cancel
                      </button>
                    </form>
                  ) : (
                    <>
                      <span>
                        {category}
                        <small>{items.filter((item) => item.category === category).length}</small>
                      </span>
                      <div>
                        <button
                          className="admin-text-button"
                          type="button"
                          onClick={() => {
                            setEditingCategory(category);
                            setCategoryDraft(category);
                          }}
                        >
                          Rename
                        </button>
                        <button
                          className="admin-icon-button"
                          type="button"
                          aria-label={`Delete ${category}`}
                          title={isUsed ? "Remove or reassign its dishes first" : "Delete category"}
                          disabled={isUsed}
                          onClick={() => setCategories((current) => current.filter((entry) => entry !== category))}
                        >
                          ×
                        </button>
                      </div>
                    </>
                  )}
                </li>
              );
            })}
          </ul>
        </AdminPanel>

        <AdminPanel
          title={editingId ? "Edit dish" : "Add a dish"}
          description="Dish details and visibility controls for this page preview."
          className="admin-menu-editor"
        >
          <form className="admin-form-grid" onSubmit={saveDish}>
            <AdminField
              label="Dish name"
              name="dish-name"
              value={form.name}
              onChange={(value) => updateForm("name", value)}
              placeholder="Dish name"
              required
            />
            <label className="admin-field">
              <span>Category</span>
              <select
                value={form.category || categories[0] || ""}
                onChange={(event) => updateForm("category", event.target.value)}
                required
              >
                {categories.map((category) => (
                  <option value={category} key={category}>{category}</option>
                ))}
              </select>
            </label>
            <AdminTextArea
              label="Description"
              name="dish-description"
              value={form.description}
              onChange={(value) => updateForm("description", value)}
              placeholder="A short description"
              rows={3}
            />
            <AdminField
              label="Price placeholder"
              name="dish-price"
              value={form.price}
              onChange={(value) => updateForm("price", value)}
              placeholder="$—"
            />
            <AdminField
              label="Image URL (preview only)"
              name="dish-image"
              type="url"
              value={form.image}
              onChange={(value) => updateForm("image", value)}
              placeholder="https://"
              required
            />
            <div className="admin-toggle-row">
              <label>
                <input
                  type="checkbox"
                  checked={form.featured}
                  onChange={(event) => updateForm("featured", event.target.checked)}
                />
                <span>Featured dish</span>
              </label>
              <label>
                <input
                  type="checkbox"
                  checked={form.available}
                  onChange={(event) => updateForm("available", event.target.checked)}
                />
                <span>Available</span>
              </label>
            </div>
            <div className="admin-form-actions">
              <button className="admin-button admin-button--primary" type="submit">
                {editingId ? "Update preview" : "Add to preview"}
              </button>
              {editingId ? (
                <button className="admin-button admin-button--quiet" type="button" onClick={resetForm}>
                  Cancel edit
                </button>
              ) : null}
            </div>
          </form>
        </AdminPanel>
      </div>

      <AdminPanel
        title="Dishes"
        description="Current sample copy with temporary controls."
        className="admin-menu-list-panel"
      >
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th scope="col">Dish</th>
                <th scope="col">Category</th>
                <th scope="col">Price</th>
                <th scope="col">Status</th>
                <th scope="col"><span className="admin-sr-only">Actions</span></th>
              </tr>
            </thead>
            <tbody>
              {items.map((item) => (
                <tr key={item.id}>
                  <td>
                    <strong>{item.name}</strong>
                    <span className="admin-table__sub">{item.description}</span>
                  </td>
                  <td>{item.category}</td>
                  <td>{item.price || "$—"}</td>
                  <td>
                    <span className={`admin-status-pill${item.available ? " admin-status-pill--active" : ""}`}>
                      {item.available ? "Available" : "Hidden"}
                    </span>
                    {item.featured ? <span className="admin-featured-pill">Featured</span> : null}
                  </td>
                  <td>
                    <div className="admin-row-actions">
                      <button className="admin-text-button" type="button" onClick={() => editDish(item)}>
                        Edit
                      </button>
                      <button
                        className="admin-text-button admin-text-button--danger"
                        type="button"
                        onClick={() => {
                          setItems((current) => current.filter((dish) => dish.id !== item.id));
                          setNotice("Dish removed from this temporary preview only.");
                        }}
                      >
                        Remove
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </AdminPanel>
    </>
  );
}
