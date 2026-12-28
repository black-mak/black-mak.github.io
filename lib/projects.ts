// The eight projects as the homepage shows them. Copy keys live in lib/i18n,
// case study content in lib/cases.
export type Category = "identity" | "calligraphy" | "logos" | "outdoor";

export type Project = {
  n: string;
  slug: string;
  category: Category;
  behance: string;
  img: string;
  key: string;
  /**
   * Set when the cover is a designed plate with type on it. It is then shown
   * whole, at its own proportions, and never cropped or drifted.
   */
  frame?: `${number} / ${number}`;
};

const CDN = "https://mir-s3-cdn-cf.behance.net/project_modules";
const GALLERY = "https://www.behance.net/gallery";

export const PROJECTS: Project[] = [
  {
    n: "01",
    slug: "logos-vol-1",
    category: "logos",
    behance: `${GALLERY}/60219345/LOGOS-VOL-1`,
    img: `${CDN}/max_1200_webp/c03acd60219345.6ad021bd2ee14.jpg`,
    key: "work.p1",
    frame: "16 / 10",
  },
  {
    n: "02",
    slug: "black-mak-identity",
    category: "identity",
    behance: `${GALLERY}/70417691/BLACK-MAK-IDENTITY`,
    img: `${CDN}/1400_webp/9ebb8e70417691.6aca88cd861fc.jpg`,
    key: "work.p2",
    frame: "16 / 10",
  },
  {
    n: "03",
    slug: "calligraphi-works",
    category: "calligraphy",
    behance: `${GALLERY}/67494575/Calligraphy-Work`,
    img: "/images/work/calligraphi-cover.jpg",
    key: "work.p3",
  },
  {
    n: "04",
    slug: "one-point-one",
    category: "identity",
    behance: `${GALLERY}/37676919/11-ONE-POINT-ONE-Visual-identity`,
    img: `${CDN}/1400_webp/357a5837676919.6acf2ed499614.png`,
    key: "work.p4",
    frame: "16 / 10",
  },
  {
    n: "05",
    slug: "logos-vol-2",
    category: "logos",
    behance: `${GALLERY}/181721153/LOGOS-VOLI`,
    img: `${CDN}/1400_webp/310ff4181721153.6a69232816c9e.jpg`,
    key: "work.p5",
  },
  {
    n: "06",
    slug: "security-eye",
    category: "identity",
    behance: `${GALLERY}/38153367/SECURITY-EYE-VISUAL-IDENTITY`,
    img: `${CDN}/1400_webp/804ef038153367.6acf55ae0abb4.jpg`,
    key: "work.p6",
    frame: "16 / 10",
  },
  {
    n: "07",
    slug: "makeen",
    category: "calligraphy",
    behance: `${GALLERY}/224445345/MAKEEN`,
    img: "/images/work/makeen/makeen-sheet.jpg",
    key: "work.p7",
    frame: "1454 / 658",
  },
  {
    n: "08",
    slug: "outdoor-advertising",
    category: "outdoor",
    behance: `${GALLERY}/37676905/OUTDOOR-ADVERTISING-WORKS-BANNERS`,
    img: "/images/work/banners/ban-06.jpg",
    key: "work.p8",
  },
];
