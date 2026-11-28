/**
 * Animated shorts. Videos stream from the KowiVerse deployment,
 * thumbnails are local.
 */

export type Short = {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  video: string;
  aspect: "9:16" | "16:9";
};

const VIDEO_BASE = "https://kowiverse.vercel.app/videos";

export const shorts: Short[] = [
  {
    id: "tinggi",
    title: "Bagaimana Jika Makin Tua, Makin Tinggi?",
    description: "A town where every birthday makes you taller, from 1 metre all the way to 25.",
    thumbnail: "/images/shorts/tinggi.webp",
    video: `${VIDEO_BASE}/tinggi.mp4`,
    aspect: "9:16",
  },
  {
    id: "gravitasi",
    title: "Bagaimana Jika Dunia Tanpa Gravitasi?",
    description: "One morning the whole town starts floating up into the sky.",
    thumbnail: "/images/shorts/gravitasi.webp",
    video: `${VIDEO_BASE}/gravitasi.mp4`,
    aspect: "9:16",
  },
  {
    id: "hujan-terbalik",
    title: "Bagaimana Jika Hujan Turun ke Langit?",
    description: "Rain falls upwards, until the clouds get too heavy and it all comes down at once.",
    thumbnail: "/images/shorts/hujan-terbalik.webp",
    video: `${VIDEO_BASE}/hujan-terbalik.mp4`,
    aspect: "9:16",
  },
  {
    id: "mimpi-lila",
    title: "Lila dan Mimpi yang Jadi Nyata",
    description: "Lila’s dreams start appearing in the real world, and a talking cat helps her find out why.",
    thumbnail: "/images/shorts/mimpi-lila.webp",
    video: `${VIDEO_BASE}/mimpi-lila.mp4`,
    aspect: "9:16",
  },
  {
    id: "pulau-raka-naya",
    title: "Raka, Naya, dan Pulau Misterius",
    description: "Two kids stranded on an island that trembles, and a huge stone covered in strange marks.",
    thumbnail: "/images/shorts/pulau-raka-naya.webp",
    video: `${VIDEO_BASE}/pulau-raka-naya.mp4`,
    aspect: "9:16",
  },
  {
    id: "uang-dari-langit",
    title: "Bagaimana Jika Uang Turun dari Langit?",
    description: "Everyone gets rich overnight, and then prices shoot up too. A stick-figure short about money.",
    thumbnail: "/images/shorts/uang-dari-langit.webp",
    video: `${VIDEO_BASE}/uang-dari-langit.mp4`,
    aspect: "16:9",
  },
];
