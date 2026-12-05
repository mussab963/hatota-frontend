// Adapt backend narrators to the existing narrator cards
export function mapNarrators(narrators) {
  return narrators.map((narrator) => ({
    value: String(narrator.id),
    initial: narrator.displayName.charAt(0),
    title: narrator.displayName,
    description: [narrator.bio, narrator.dialect].filter(Boolean).join(" — "),
  }));
}

const musicLabels = {
  calm: "تهويدة نوم هادئة",
  adventure: "موسيقى مغامرات حماسية",
};

// Adapt available background music
export function mapMusicOptions(music) {
  return [
    { value: "none", label: "بدون موسيقى" },

    ...music
      .filter((item) => item.isActive)
      .map((item) => ({
        value: String(item.id),
        label: musicLabels[item.mood] ?? item.name,
      })),
  ];
}

// Local duration options until story creation is connected
export const durations = [
  { value: "5", label: "5 دقائق" },
  { value: "10", label: "10 دقائق" },
  { value: "15", label: "15 دقيقة" },
];
