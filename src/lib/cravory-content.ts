export const photos = {
  hero: "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=2200&q=88",
  cafe:
    "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1200&q=86",
  tea:
    "https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=800&q=85",
  smallPlates:
    "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=85",
  table:
    "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=86",
  bread:
    "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=1200&q=85",
  feast:
    "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1500&q=86",
  greens:
    "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=85",
  dessert:
    "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=900&q=85",
  pasta:
    "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=900&q=85",
  curry:
    "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=900&q=85",
  closing:
    "https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=2200&q=88",
  footer:
    "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1500&q=86",
  mobileMenu:
    "https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=1000&q=85",
};

export const promoCards = [
  {
    title: "Something good is cooking",
    note: "Meet the Cravory menu",
    image: photos.smallPlates,
    alt: "A table of colourful small plates to share",
    href: "/menu",
  },
  {
    title: "A table with your name on it",
    note: "Make an evening of it",
    image: photos.table,
    alt: "A warmly lit table in a neighbourhood restaurant",
    href: "/book-a-table",
  },
  {
    title: "Stay for one more",
    note: "There’s always room",
    image: photos.bread,
    alt: "Freshly baked bread ready to be shared",
    href: "/our-story",
  },
];

export const dishes = [
  {
    name: "Sunday sauce rigatoni",
    category: "FROM THE KITCHEN",
    description: "Slow-simmered tomato, basil, and parmesan.",
    image: photos.pasta,
    alt: "Fresh pasta with tomato sauce and herbs",
    price: "$—",
  },
  {
    name: "Market garden bowl",
    category: "A LITTLE GREENER",
    description: "Crisp leaves, citrus, toasted seeds, and herbs.",
    image: photos.greens,
    alt: "A bright seasonal salad with greens and vegetables",
    price: "$—",
  },
  {
    name: "The long-table roast",
    category: "MADE FOR SHARING",
    description: "A generous centrepiece with all the good bits.",
    image: photos.feast,
    alt: "A warm, hearty roast made for a shared table",
    price: "$—",
  },
  {
    name: "A little something sweet",
    category: "SAVE ROOM",
    description: "Soft cream, ripe fruit, and one last spoonful.",
    image: photos.dessert,
    alt: "A layered cream dessert topped with fresh fruit",
    price: "$—",
  },
  {
    name: "The warm-spice pot",
    category: "SOMETHING COMFORTING",
    description: "Slow-cooked, fragrant, and ready to pass around.",
    image: photos.curry,
    alt: "A fragrant, warmly spiced curry in a bowl",
    price: "$—",
  },
];
