import cooperationCover from "../../../../assets/images/schools/cooperation.webp";
import organizationCover from "../../../../assets/images/schools/organization.webp";
import sharingCover from "../../../../assets/images/schools/sharing.webp";
import calmnessCover from "../../../../assets/images/schools/calmness.webp";

export const schoolStoryFilters = [
  {
    id: "all",
    label: "الكل",
  },
  {
    id: "cooperation",
    label: "قيمة التعاون (قيمة الأسبوع)",
  },
  {
    id: "morning",
    label: "طابور الصباح والحلقة الأولى",
  },
  {
    id: "nap",
    label: "وقت القيلولة والاسترخاء",
  },
  {
    id: "activities",
    label: "أركان الفصل التعليمية",
  },
];

export const schoolStories = [
  {
    id: 1,
    title: "أبطال مجموعة البراعم يتعاونون في بناء برج المكعبات",
    category: "التعاون والمشاركة",
    cover: cooperationCover,
    durationMinutes: 6,
    badge: "مجموعة البراعم",
    isFeatured: false,
    filters: ["cooperation", "activities"],
    qrTitle: "امسح للاستماع الفوري",
    qrDescription: "جاهز للطباعة والتعليق",
    audioUrl: null,
    qrUrl: null,
  },
  {
    id: 2,
    title: "سر النظافة وعلبة الألوان السحرية",
    category: "النظام والترتيب",
    cover: organizationCover,
    durationMinutes: 4,
    badge: "مجموعة البراعم",
    isFeatured: false,
    filters: ["morning", "activities"],
    qrTitle: "بصوت ماما نورة",
    qrDescription: "جاهز لملصقات الأدراج",
    audioUrl: null,
    qrUrl: null,
  },
  {
    id: 3,
    title: "حكاية العصفور الصغير الذي شارك طعامه",
    category: "المشاركة والإيثار",
    cover: sharingCover,
    durationMinutes: 5,
    badge: "قيمة الأسبوع",
    isFeatured: true,
    filters: ["cooperation", "morning"],
    qrTitle: "قصة قيمة الإيثار",
    qrDescription: "جاهز للمسح",
    audioUrl: null,
    qrUrl: null,
  },
  {
    id: 4,
    title: "هدوء المساء وسكون الصف الجميل",
    category: "الاسترخاء والقيلولة",
    cover: calmnessCover,
    durationMinutes: 8,
    badge: "مجموعة البراعم",
    isFeatured: false,
    filters: ["nap"],
    qrTitle: "أصوات بيضاء مهدئة",
    qrDescription: "ركن القراءة الهادئة",
    audioUrl: null,
    qrUrl: null,
  },
];
