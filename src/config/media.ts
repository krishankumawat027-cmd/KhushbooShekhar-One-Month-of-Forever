/**
 * CENTRAL MEDIA CONFIGURATION
 * ---------------------------------------------------------------
 * Every photo, video and the music track of the website is listed
 * here and nowhere else. To add, remove or replace something:
 *
 *   1. Put the file in the matching folder inside  public/
 *        public/images/hero | prewedding | varmala | wedding | gallery
 *        public/videos/prewedding | varmala | wedding
 *        public/music
 *   2. Point the "src" (or "poster") below at it. Local paths start with "/"
 *      and leave out the word "public"; film sources may be embed URLs.
 *
 * Only media files verified in public/ are listed below.
 */

export type Photo = {
  src: string;
  alt: string;
  caption?: string;
  /**
   * For the two full-screen photos: which part stays in view when the photo is
   * cropped on a phone, as "left-to-right top-to-bottom" (default "50% 50%").
   */
  focus?: string;
};

export type Film = {
  id: string;
  title: string;
  description: string;
  /** The video player URL. */
  src: string;
  /** The thumbnail shown before the film plays. */
  poster: string;
};

export type GalleryCategory =
  | "Pre-Wedding"
  | "Wedding"
  | "Couple Portraits"
  | "Family Moments"
  | "Candid"
  | "Ceremony Memories";

export type GalleryPhoto = Photo & { category: GalleryCategory };

export type StoryChapter = {
  title: string;
  label: string;
  caption: string;
  photo: Photo;
};

export const media = {
  music: {
    src: "/music/dekhha-tenu.mp3",
    volume: 0.3,
  },

  /* ---------------- Section 1: Welcome ---------------- */
  hero: {
    src: "/images/gallery/couple-evening-portrait.jpg",
    alt: "Khushboo and Shekhar together at their wedding celebration",
    focus: "50% 50%",
  } satisfies Photo,

  /* ---------------- Section 2: Love Story ---------------- */
  loveStory: [
    {
      title: "Before Forever",
      label: "A little walk together",
      caption: "Hand in hand, toward the beginning of a beautiful new chapter.",
      photo: {
        src: "/images/prewedding/prewedding-walk.jpg",
        alt: "Khushboo and Shekhar walking hand in hand outdoors",
      },
    },
    {
      title: "A Promise for Life",
      label: "A moment to remember",
      caption: "A promise shared between two hearts, surrounded by the people they love.",
      photo: {
        src: "/images/gallery/wedding-proposal-moment.jpg",
        alt: "Khushboo and Shekhar sharing a proposal moment",
      },
    },
    {
      title: "The Wedding Celebration",
      label: "Surrounded by family",
      caption: "A day made brighter by family, blessings and being together.",
      photo: {
        src: "/images/gallery/family-wedding-portrait.jpg",
        alt: "Khushboo and Shekhar with family during their wedding",
      },
    },
    {
      title: "Sacred Promises",
      label: "21 November 2026",
      caption: "Seven sacred steps, and the start of a lifetime side by side.",
      photo: {
        src: "/images/gallery/wedding-sacred-fire.jpg",
        alt: "Khushboo and Shekhar holding hands beside the sacred wedding fire",
      },
    },
  ] satisfies StoryChapter[],

  /* ---------------- Section 3: Pre-Wedding Film ---------------- */
  preWeddingFilm: {
    id: "prewedding-film",
    title: "Pre-Wedding Film",
    description: "The days before forever began.",
    src: "https://www.youtube.com/embed/wSinImqcPFc",
    poster: "/images/prewedding/prewedding-palace-portrait.jpg",
  } satisfies Film,

  /* ---------------- Section 4: Varmala Moments ---------------- */
  varmala: {
    film: {
      id: "varmala",
      title: "The Varmala",
      description: "The garlands, the smiles and the moment everyone cheered.",
      src: "https://www.youtube.com/embed/vN7roYWvVkE",
      poster: "/images/varmala/varmala-03.jpg",
    } satisfies Film,
    photos: [
      {
        src: "/images/gallery/wedding-embrace-portrait.jpg",
        alt: "Khushboo and Shekhar embracing after exchanging wedding garlands",
        caption: "Side by side, from this moment on.",
      },
      {
        src: "/images/gallery/wedding-couple-portrait.jpg",
        alt: "Khushboo and Shekhar together in their wedding attire and garlands",
        caption: "Two hearts, one beautiful beginning.",
      },
    ] satisfies Photo[],
  },

  /* ---------------- Section 5: Wedding Highlights ---------------- */
  weddingFilms: [] satisfies Film[],

  /* ---------------- Section 6: Wedding Gallery ---------------- */
  gallery: [
    {
      src: "/images/gallery/bride-dance-performance.jpg",
      alt: "Khushboo dancing during the wedding celebration",
      category: "Wedding",
    },
    {
      src: "/images/gallery/bride-mehndi-closeup.jpg",
      alt: "Khushboo showing her intricate mehndi designs",
      category: "Ceremony Memories",
    },
    {
      src: "/images/gallery/bride-seated-portrait.jpg",
      alt: "Khushboo in her traditional red wedding attire",
      category: "Wedding",
    },
    {
      src: "/images/gallery/bride-stage-portrait.jpg",
      alt: "Khushboo beneath the colorful wedding backdrop",
      category: "Wedding",
    },
    {
      src: "/images/gallery/couple-palace-portrait.jpg",
      alt: "Khushboo and Shekhar sharing a portrait in front of a palace",
      category: "Couple Portraits",
    },
    {
      src: "/images/gallery/groom-dried-floral-entry.jpg",
      alt: "Shekhar making a memorable wedding entrance",
      category: "Wedding",
    },
    {
      src: "/images/gallery/mehndi-bride-portrait.jpg",
      alt: "Khushboo at her mehndi celebration",
      category: "Ceremony Memories",
    },
    {
      src: "/images/gallery/wedding-cake-moment.jpg",
      alt: "Khushboo and Shekhar sharing a sweet wedding celebration",
      category: "Candid",
    },
    {
      src: "/images/gallery/wedding-grand-entry.jpg",
      alt: "Khushboo and Shekhar making a grand wedding entrance",
      category: "Wedding",
    },
    {
      src: "/images/gallery/wedding-ring-moment.jpg",
      alt: "Khushboo and Shekhar sharing a tender wedding moment",
      category: "Ceremony Memories",
    },
    {
      src: "/images/gallery/wedding-rings-hands.jpg",
      alt: "The couple's wedding rings resting in their hands",
      category: "Ceremony Memories",
    },
    {
      src: "/images/gallery/wedding-sindoor-ceremony.jpg",
      alt: "Khushboo and Shekhar during their wedding ceremony",
      category: "Ceremony Memories",
    },
    {
      src: "/images/gallery/wedding-together-smile.jpg",
      alt: "Khushboo and Shekhar smiling together in their wedding attire",
      category: "Couple Portraits",
    },
  ] satisfies GalleryPhoto[],

  /* ---------------- Section 8: Forever Together ---------------- */
  finale: {
    src: "/images/gallery/wedding-sparkler-kiss.jpg",
    alt: "Khushboo and Shekhar sharing a wedding kiss amid sparkling lights",
    focus: "50% 50%",
  } satisfies Photo,
};
