import { Shield, Users, HandHeart, Heart, Sparkles } from "lucide-react";

import forestImage from "../../../../assets/images/theme-forest.webp";
import spaceImage from "../../../../assets/images/theme-space.webp";
import oceanImage from "../../../../assets/images/theme-ocean.webp";
import schoolImage from "../../../../assets/images/theme-school.webp";
import adventureImage from "../../../../assets/images/forest-story.webp";

// Local visual assets for backend story categories
const worldAppearance = {
  Adventure: {
    image: adventureImage,
    description: "رحلة مشوقة مليئة بالاكتشافات والمغامرات",
  },
  Animals: {
    image: forestImage,
    description: "مغامرة الغابة والحيوانات السحرية",
  },
  Space: {
    image: spaceImage,
    description: "رحلة استكشاف الفضاء والنجوم والمجرات",
  },
  Ocean: {
    image: oceanImage,
    description: "اكتشاف أعماق البحار والشعاب العجيبة",
  },
  School: {
    image: schoolImage,
    description: "مغامرات أبطال الروضة والمدرسة",
  },
};

const valueIcons = {
  Courage: Shield,
  Honesty: HandHeart,
  Sharing: Heart,
  Hygiene: Sparkles,
  "Helping friends": Users,
};

// Adapt backend categories to the existing UI components
export function mapStoryCategories(categories) {
  return {
    storyWorlds: categories
      .filter((category) => category.kind === "theme")
      .map((category) => ({
        value: category.id,
        title: category.name,
        image: worldAppearance[category.nameEn]?.image ?? adventureImage,
        description:
          worldAppearance[category.nameEn]?.description ?? category.name,
      })),

    educationalValues: categories
      .filter((category) => category.kind === "value")
      .map((category) => ({
        value: category.id,
        label: category.name,
        icon: valueIcons[category.nameEn] ?? Heart,
      })),
  };
}
