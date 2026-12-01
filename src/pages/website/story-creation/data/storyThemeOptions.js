import { Shield, Users, HandHeart, Moon } from "lucide-react";
import forestImage from "../../../../assets/images/theme-forest.webp";
import spaceImage from "../../../../assets/images/theme-space.webp";
import oceanImage from "../../../../assets/images/theme-ocean.webp";
import schoolImage from "../../../../assets/images/theme-school.webp";

export const storyWorlds = [
  {
    value: "forest",
    image: forestImage,
    title: "مغامرة الغابة والحيوانات السحرية",
    description: "رحلة للبحث عن كنز مخبأ بين الكائنات اللطيفة وأشجار النور",
  },
  {
    value: "space",
    image: spaceImage,
    title: "رحلة استكشاف الفضاء والنجوم",
    description: "مركبة فضائية تطير بين المجرات الملونة للبحث عن شهاب تائه",
  },
  {
    value: "ocean",
    image: oceanImage,
    title: "أعماق البحار والشعاب العجيبة",
    description: "اكتشاف لؤلؤة الشجاعة مع الدلافين وحراس الشعاب المرجانية",
  },
  {
    value: "school",
    image: schoolImage,
    title: "أبطال الروضة والمدرسة والمغامرة",
    description: "يوم مميز لحل لغز في ساحة اللعب والتعاون",
  },
];

export const educationalValues = [
  {
    value: "courage",
    label: "الشجاعة والثقة بالنفس",
    icon: Shield,
  },
  {
    value: "cooperation",
    label: "مساعدة الأصدقاء والتعاون",
    icon: Users,
  },
  {
    value: "honesty",
    label: "الصدق والأمانة",
    icon: HandHeart,
  },
  {
    value: "calmness",
    label: "الهدوء والنوم المبكر",
    icon: Moon,
  },
];
