import realisticImage from "../../../../assets/images/art-realistic.webp";
import cartoonImage from "../../../../assets/images/art-cartoon.webp";
import watercolorImage from "../../../../assets/images/art-watercolor.webp";
import threeDImage from "../../../../assets/images/art-3d.webp";

export const artStyles = [
  {
    value: "realistic",
    image: realisticImage,
    title: "واقعي خيالي فاخر",
    description: "تفاصيل حية تأسر العين مستوحاة من الحياة",
  },
  {
    value: "cartoon",
    image: cartoonImage,
    title: "كرتوني لطيف ومرح",
    description: "ألوان مشرقة وأشكال مرحة بسيطة",
  },
  {
    value: "watercolor",
    image: watercolorImage,
    title: "ألوان مائية حالمة",
    description: "كلاسيكي دافئ ولمسات ريشة هادئة للنوم",
  },
  {
    value: "3d",
    image: threeDImage,
    title: "سحري ثلاثي الأبعاد (Pixar)",
    description: "إضاءة حية وأبعاد عميقة محببة للأطفال",
  },
];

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
