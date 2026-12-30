export type GalleryPhoto = {
  src: string;
  alt: string;
  caption: string;
};

export const IMPACT_PHOTOS: GalleryPhoto[] = [
  {
    src: "/gallery/impact-1.jpg",
    alt: "توزيع وجبات اللحم على المستفيدين تحت الشجرة",
    caption: "يوم التوزيع",
  },
  {
    src: "/gallery/impact-2.jpg",
    alt: "تجمع المستفيدين لاستلام وجباتهم",
    caption: "تجهيز التوزيع",
  },
  {
    src: "/gallery/impact-3.jpg",
    alt: "أطباق الوجبات جاهزة للتوزيع على المستفيدين",
    caption: "الأطباق جاهزة",
  },
  {
    src: "/gallery/impact-4.jpg",
    alt: "توزيع اللحوم على الأسر المستفيدة",
    caption: "توزيع اللحوم",
  },
];

export type ProofMediaItem =
  | { type: "photo"; src: string; alt: string; caption: string }
  | { type: "video"; src: string; poster: string; alt: string; caption: string };

/** Shown in this order: photo, video, photo, video... */
export const PROOF_MEDIA: ProofMediaItem[] = [
  { type: "photo", ...IMPACT_PHOTOS[0] },
  {
    type: "video",
    src: "/gallery/distribution-2026-12-29.mp4",
    poster: "/gallery/distribution-2026-12-29-poster.jpg",
    alt: "فيديو توثيقي لتوزيع وجبات الإطعام على المستفيدين",
    caption: "فيديو توزيع الإطعام 29 ديسمبر 2026",
  },
  {
    type: "photo",
    src: "/gallery/impact-6.jpeg",
    alt: "أطفال يحملون أطباق الفاكهة والعصائر لتوزيعها على المستفيدين",
    caption: "توزيع الفاكهة والعصائر",
  },
  {
    type: "video",
    src: "/gallery/distribution-2026-12-28.mp4",
    poster: "/gallery/distribution-2026-12-28-poster.jpg",
    alt: "فيديو توثيقي لتوزيع وجبات الإطعام على المستفيدين",
    caption: "فيديو توزيع الإطعام 28 ديسمبر 2026",
  },
  { type: "photo", ...IMPACT_PHOTOS[1] },
  {
    type: "video",
    src: "/gallery/distribution-2026-12-27.mp4",
    poster: "/gallery/distribution-2026-12-27-poster.jpg",
    alt: "فيديو توثيقي لتوزيع وجبات الإطعام على المستفيدين",
    caption: "فيديو توزيع الإطعام 27 ديسمبر 2026",
  },
  {
    type: "photo",
    src: "/gallery/impact-5.jpeg",
    alt: "وجبات موزعة تحت المظلات على المستفيدين",
    caption: "التوزيع تحت المظلات",
  },
  {
    type: "video",
    src: "/gallery/distribution-2026-12-25.mp4",
    poster: "/gallery/distribution-2026-12-25-poster.jpg",
    alt: "فيديو توثيقي لتوزيع وجبات الإطعام على المستفيدين",
    caption: "فيديو توزيع الإطعام 25 ديسمبر 2026",
  },
  { type: "photo", ...IMPACT_PHOTOS[3] },
  {
    type: "video",
    src: "/gallery/distribution-children.mp4",
    poster: "/gallery/distribution-children-poster.jpg",
    alt: "أطفال يتناولون وجبات الإطعام الموزعة عليهم",
    caption: "فيديو إطعام الأطفال",
  },
];
