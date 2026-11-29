import { useState } from "react";

import ChildDetailsSection from "./sections/ChildDetailsSection";
import StoryThemeSection from "./sections/StoryThemeSection";
import StoryAudioSection from "./sections/StoryAudioSection";
import StoryCoverSection from "./sections/StoryCoverSection";
import StoryReviewSection from "./sections/StoryReviewSection";
import StoryCreationHeader from "./sections/StoryCreationHeader";

const themeLabels = {
  forest: "مغامرة الغابة السحرية",
  space: "رحلة الفضاء والنجوم",
  ocean: "أعماق البحار",
  school: "أبطال المدرسة",
};

export default function StoryCreationPage() {
  const [summary, setSummary] = useState({
    childName: "",
    ageLabel: "",
    themeLabel: themeLabels.forest,
    durationLabel: "",
    isComplete: false,
  });

  const handleFormChange = (event) => {
    const form = event.currentTarget;
    const data = new FormData(form);

    const childName = data.get("childName")?.trim();
    const age = data.get("childAge");
    const theme = data.get("storyTheme");
    const duration = data.get("storyDuration");

    setSummary({
      childName,
      ageLabel: age ? `${age} سنة` : "",
      themeLabel: themeLabels[theme] || "",
      durationLabel: duration
        ? `${duration} ${duration === "15" ? "دقيقة" : "دقائق"}`
        : "",
      isComplete: Boolean(childName) && form.matches(":valid"),
    });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
  };

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-6 sm:px-6 lg:py-8">
      <StoryCreationHeader />

      <form
        className="space-y-8"
        onChange={handleFormChange}
        onSubmit={handleSubmit}
      >
        <ChildDetailsSection />
        <StoryThemeSection />
        <StoryAudioSection />
        <StoryCoverSection />
        <StoryReviewSection summary={summary} />
      </form>
    </div>
  );
}
