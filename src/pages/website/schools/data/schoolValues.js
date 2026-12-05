import { Users, Archive, Heart, Ear, Smile, Flame } from "lucide-react";

export const schoolValues = [
  {
    id: "cooperation",
    title: "التعاون والمشاركة",
    category: "قيمة الأسبوع المعتمدة",
    subtitle: "العمل الجماعي، تقاسم الألعاب، ومساعدة الرفاق",
    description:
      "تساعد الأطفال على إدراك قيمة مساعدة زملائهم وبناء الأبراج والمجسمات معاً دون خلافات.",
    storiesCount: 4,
    icon: Users,
    isFeatured: true,
  },
  {
    id: "organization",
    title: "النظام والترتيب",
    category: "الروتين اليومي",
    subtitle: "إعادة الأدوات لمكانها بعد انتهاء ركن اللعب",
    description:
      "حكايات تحفز الشخصيات على ترتيب الألعاب والألوان والمكعبات بطريقة ممتعة.",
    storiesCount: 3,
    icon: Archive,
    isFeatured: false,
  },
  {
    id: "honesty",
    title: "الصدق والأمانة",
    category: "الأخلاق والإيمان",
    subtitle: "قول الحقيقة والاعتراف بالخطأ بشجاعة",
    description:
      "غرس الشجاعة الأدبية في قول الصدق وحفظ أدوات الزملاء والأمانات المدرسية.",
    storiesCount: 5,
    icon: Heart,
    isFeatured: false,
  },
  {
    id: "calmness",
    title: "الاستماع والهدوء",
    category: "الاسترخاء الصفي",
    subtitle: "الإنصات للمعلمة وقت القصة والاسترخاء",
    description:
      "حكايات صوتية هادئة مصحوبة بنغمات طبيعية تساعد على الاسترخاء بعد الأنشطة الحركية.",
    storiesCount: 4,
    icon: Ear,
    isFeatured: false,
  },
  {
    id: "kindness",
    title: "اللطف واحترام الآخر",
    category: "العلاقات الإيجابية",
    subtitle: "الكلمات الطيبة، الترحيب، وتقبل الاختلاف",
    description:
      "تعلم الكلمات السحرية مثل من فضلك وشكراً، والتعبير عن المشاعر بطريقة راقية وهادئة.",
    storiesCount: 6,
    icon: Smile,
    isFeatured: false,
  },
  {
    id: "courage",
    title: "الشجاعة وتجربة الجديد",
    category: "بناء الشخصية",
    subtitle: "تجاوز الخجل وتجربة أنشطة وطعام جديد",
    description:
      "تشجيع الطفل الخجول على المشاركة في مسرح الصف وتجربة الألعاب الجماعية بثقة وأمان.",
    storiesCount: 3,
    icon: Flame,
    isFeatured: false,
  },
];

export const weeklyValue = {
  valueId: "cooperation",
  label: "قيمة هذا الأسبوع لمجموعة البراعم",
  title: "التعاون والمشاركة في ترتيب الصف",
};
