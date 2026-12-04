import forestCover from '../../../../assets/images/forest-story.webp'
import schoolCover from '../../../../assets/images/theme-school.webp'
import spaceCover from '../../../../assets/images/space-story.webp'
import balloonCover from '../../../../assets/images/balloon-story.webp'

export const storyTypes = {
  family: 'عائلي',
  school: 'مدرسة',
}

export const qrStatuses = {
  active: 'مفعّل',
  inactive: 'غير مفعّل',
}

export const storiesData = [
  {
    id: 'QR-8841',
    title: 'مغامرة ريان في غابة الأصدقاء',
    childName: 'ريان السالم',
    type: 'family',
    qrStatus: 'active',
    createdAt: '2025-05-18',
    coverUrl: forestCover,
    audioUrl: null,
    qrImageUrl: null,
  },
  {
    id: 'QR-7319',
    title: 'سر النظافة ومدينة الألوان',
    childName: 'الصف التمهيدي (أ)',
    type: 'school',
    qrStatus: 'active',
    createdAt: '2025-05-16',
    coverUrl: schoolCover,
    audioUrl: null,
    qrImageUrl: null,
  },
  {
    id: 'QR-6502',
    title: 'رحلة مريم إلى كوكب النجوم',
    childName: 'مريم العتيبي',
    type: 'family',
    qrStatus: 'active',
    createdAt: '2025-05-14',
    coverUrl: spaceCover,
    audioUrl: null,
    qrImageUrl: null,
  },
  {
    id: 'QR-5104',
    title: 'حكاية العصفور الصغير',
    childName: 'روضة البراعم',
    type: 'school',
    qrStatus: 'inactive',
    createdAt: '2025-05-10',
    coverUrl: balloonCover,
    audioUrl: null,
    qrImageUrl: null,
  },
]