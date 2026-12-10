const productionPhases = [
  { status: "draft", label: "مسودة غير مرسلة" },
  { status: "pending", label: "بانتظار بدء الإنتاج" },
  { status: "generating_script", label: "توليد نص القصة" },
  { status: "script_review", label: "مراجعة نص القصة" },
  { status: "generating_media", label: "إنتاج وسائط القصة" },
  { status: "media_review", label: "مراجعة وسائط القصة" },
  { status: "published", label: "اكتمل إنتاج القصة" },
];

const statusMap = {
  draft: "draft",
  pending: "in_production",
  generating_script: "in_production",
  script_review: "in_production",
  generating_media: "in_production",
  media_review: "in_production",
  published: "completed",
  failed: "failed",
  cancelled: "cancelled",
};

// Adapt backend library items to the existing story cards
export function mapLibraryStory(item) {
  const requestStatus = String(item.status ?? "").toLowerCase();
  const status = statusMap[requestStatus] ?? "unknown";

  const phaseIndex = productionPhases.findIndex(
    (phase) => phase.status === requestStatus,
  );

  const phase = productionPhases[phaseIndex];

  const description =
    requestStatus === "failed"
      ? "تعذر إنتاج القصة"
      : requestStatus === "cancelled"
        ? "تم إلغاء القصة"
        : (phase?.label ?? "حالة الإنتاج غير متاحة");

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
    requestStatus,
    playable,

    badge: item.gifted ? "قصة هدية" : "حكاية مخصصة",

    description,

    currentStep: phaseIndex >= 0 ? phaseIndex + 1 : null,
    totalSteps: productionPhases.length,

    createdAt: item.createdAt || "",

    isFavorite: item.isFavorite === true,
    isGift: item.gifted === true,
    progressPercent: item.progressPercent ?? null,
  };
}
