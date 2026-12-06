const phaseLabels = {
  1: "مسودة غير مرسلة",
  2: "مراجعة نص القصة",
  3: "تسجيل القصة صوتياً",
  4: "مراجعة التسجيل الصوتي",
  5: "بانتظار الغلاف الفني",
  6: "اكتمل إنتاج القصة",
};

// Adapt backend library items to the existing story cards
export function mapLibraryStory(item) {
  const status = item.completed
    ? "completed"
    : String(item.status).toLowerCase() === "draft"
      ? "draft"
      : "in_production";

  const playable = item.playable === true && item.storyId != null;

  return {
    id: item.requestId,
    requestId: item.requestId,
    storyId: item.storyId,

    title: item.title || "حكاية بدون عنوان",
    childId: item.childId,
    childName: item.childName || "—",

    narrator: item.narrator?.displayName || "—",
    category: item.theme?.name || "—",

    durationSeconds: item.durationSeconds ?? null,
    coverUrl: item.coverUrl ?? null,

    status,
    playable,

    badge: item.gifted ? "قصة هدية" : "حكاية مخصصة",

    description: phaseLabels[item.phase] || "حالة الإنتاج غير متاحة",

    currentStep: item.phase,
    totalSteps: item.phaseTotal,

    createdAt: item.createdAt || "",

    isFavorite: item.isFavorite === true,
    isGift: item.gifted === true,
    progressPercent: item.progressPercent ?? null,
  };
}
