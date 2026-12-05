import realisticImage from "../../../../assets/images/art-realistic.webp";
import cartoonImage from "../../../../assets/images/art-cartoon.webp";
import watercolorImage from "../../../../assets/images/art-watercolor.webp";
import threeDImage from "../../../../assets/images/art-3d.webp";

// Local artwork for backend art styles
const styleImages = {
  storybook: realisticImage,
  cartoon: cartoonImage,
  watercolor: watercolorImage,
  "pixar-3d": threeDImage,
};

// Adapt backend art styles to the existing cards
export function mapArtStyles(styles) {
  return styles
    .filter((style) => style.isActive)
    .sort((a, b) => a.sortOrder - b.sortOrder)
    .map((style) => ({
      value: String(style.id),
      image: styleImages[style.code] ?? style.previewUrl,
      title: style.name,
      description: style.description,
    }));
}

export const colors = [
  { color: "#273D88", label: "أزرق" },
  { color: "#F59E0B", label: "برتقالي" },
  { color: "#EC20D8", label: "وردي" },
  { color: "#22C55E", label: "أخضر" },
];

export const hairOptions = [
  { value: "brown-short", label: "بني غامق ناعم / قصير" },
  { value: "black-short", label: "أسود قصير" },
  { value: "blonde-long", label: "أشقر طويل" },
  { value: "curly", label: "شعر مجعد" },
];

export const accessoryOptions = [
  { value: "headphones", label: "سماعات رأس ملونة سحرية" },
  { value: "glasses", label: "نظارات مميزة" },
  { value: "crown", label: "تاج سحري" },
  { value: "cape", label: "عباءة البطل" },
  { value: "none", label: "بدون إضافات" },
];
