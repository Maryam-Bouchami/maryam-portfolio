// src/data/visuals.ts
export interface Visual {
  title: string;
  image: string;
  alt: string;
  // "tall" : image haute (maquette de site), "feature" : grande vignette
  size?: "tall" | "feature";
  // "top" : la vignette montre le haut de l'image
  focus?: "top";
}

export interface Collection {
  id: string;
  title: string;
  description: string;
  badge: string;
  tools: string;
  layout: "squares" | "bento" | "portraits";
  visuals: Visual[];
}

export const collections: Collection[] = [
  {
    id: "belami",
    title: "Bel-Ami & Miel",
    description:
      "An artisan bakery that sweetens with honey only. One box, one light, one top hat: every image belongs to the same brand.",
    badge: "Fictional brand",
    tools: "Google Gemini", // ← vérifie l'outil utilisé
    layout: "squares",
    visuals: [
      {
        title: "The box",
        image: "/visuals/belami-ensemble.webp",
        alt: "Open Bel-Ami & Miel box with cookies, a donut and a muffin, next to a honey jar and a top hat on a wooden table",
      },
      {
        title: "Pistachio cookies",
        image: "/visuals/belami-cookies-pistache.webp",
        alt: "Pistachio cookies in a green Bel-Ami & Miel box with its lid beside it",
      },
      {
        title: "Hazelnut donuts",
        image: "/visuals/belami-donuts.webp",
        alt: "Four chocolate and hazelnut donuts in a green Bel-Ami & Miel box",
      },
      {
        title: "Chocolate muffins",
        image: "/visuals/belami-muffins.webp",
        alt: "Four chocolate muffins in a green Bel-Ami & Miel box",
      },
    ],
  },
  {
    id: "olivier",
    title: "Sous l'ombre de l'olivier",
    description:
      "A traditional Tunisian restaurant in Paris: AI-generated dishes, and a website concept built around them.",
    badge: "Concept",
    tools: "Google Gemini", // ← vérifie l'outil utilisé
    layout: "bento",
    visuals: [
      {
        title: "Website concept",
        image: "/visuals/olivier-maquette-site.webp",
        alt: "Website concept for the restaurant Sous l'ombre de l'olivier, with an olive tree, four dishes and a reservation section",
        size: "tall",
        focus: "top",
      },
      {
        title: "Lamb couscous",
        image: "/visuals/olivier-couscous.webp",
        alt: "Couscous with lamb, chickpeas and vegetables on a painted plate over Tunisian tiles",
        size: "feature",
      },
      {
        title: "Chorba",
        image: "/visuals/olivier-chorba.webp",
        alt: "Steaming lamb chorba in a green bowl with a lemon wedge on Tunisian tiles",
      },
      {
        title: "Méchouia",
        image: "/visuals/olivier-mechouia.webp",
        alt: "Méchouia, grilled pepper and tomato salad, on a blue plate over Tunisian tiles",
      },
    ],
  },
  {
    id: "emotions",
    title: "Five emotions",
    description:
      "A series painted with AI, from light to dark. My psychology background, in colour.",
    badge: "Personal series",
    tools: "Midjourney · Google Gemini", // ← vérifie les outils utilisés
    layout: "portraits",
    visuals: [
      {
        title: "Serenity",
        image: "/visuals/emotion-serenite.webp",
        alt: "Abstract painting in soft sand, sage and teal tones",
      },
      {
        title: "Joy",
        image: "/visuals/emotion-joie.webp",
        alt: "Abstract painting bursting with pink, yellow, blue and green",
      },
      {
        title: "Anger",
        image: "/visuals/emotion-colere.webp",
        alt: "Abstract painting of red and orange strokes over dark grey",
      },
      {
        title: "Fear",
        image: "/visuals/emotion-peur.webp",
        alt: "Dark abstract painting with scratched black layers and small touches of red and yellow",
      },
      {
        title: "Sadness",
        image: "/visuals/emotion-tristesse.webp",
        alt: "Abstract painting of a dark navy and olive swirl with dripping paint",
      },
    ],
  },
];