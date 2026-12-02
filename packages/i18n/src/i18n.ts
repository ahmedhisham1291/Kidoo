import type { LocalizedText } from '@fanoos/core';

export const LANGUAGES = ['ar', 'en'] as const;
export type Language = (typeof LANGUAGES)[number];
export type Direction = 'rtl' | 'ltr';

/** Arabic first: the app is made for Arab children. */
export const DEFAULT_LANGUAGE: Language = 'ar';

export function isLanguage(value: unknown): value is Language {
  return typeof value === 'string' && (LANGUAGES as readonly string[]).includes(value);
}

export function directionOf(language: Language): Direction {
  return language === 'ar' ? 'rtl' : 'ltr';
}

export function otherLanguage(language: Language): Language {
  return language === 'ar' ? 'en' : 'ar';
}

/** Picks the right string from CMS content (titles admins write in both languages). */
export function localized(text: LocalizedText, language: Language): string {
  return text[language];
}

const messages = {
  'brand.name': { ar: 'فانوس', en: 'fanoos' },
  'home.title': { ar: 'ماذا سنتعلّم اليوم؟', en: 'What shall we learn today?' },
  'home.starsLabel': { ar: 'نجومي', en: 'My stars' },
  'welcome.step': { ar: 'للوالدين', en: 'For parents' },
  'welcome.title': { ar: 'كم عمر طفلك؟', en: 'How old is your child?' },
  'welcome.subtitle': {
    ar: 'نختار الحروف والكلمات والألعاب المناسبة لعمره. يمكنك تغيير ذلك في أي وقت.',
    en: 'We pick the right letters, words and games for their age. You can change this anytime.',
  },
  'welcome.years': { ar: 'سنوات', en: 'years' },
  'age.3-5.name': { ar: 'المستكشفون الصغار', en: 'Little Explorers' },
  'age.3-5.about': { ar: 'الحروف والأصوات والأغاني', en: 'Letters, sounds and songs' },
  'age.6-7.name': { ar: 'بنّاؤو الكلمات', en: 'Word Builders' },
  'age.6-7.about': {
    ar: 'قراءة الكلمات والتهجئة والقصص',
    en: 'Reading words, spelling and stories',
  },
  'age.8-9.name': { ar: 'المفكرون الأذكياء', en: 'Smart Thinkers' },
  'age.8-9.about': { ar: 'الجمل والأخلاق والألغاز', en: 'Sentences, manners and puzzles' },
  'section.comingSoon': { ar: 'الدروس في الطريق!', en: 'Lessons are on their way!' },
  'section.notFound': { ar: 'لم نجد هذا القسم.', en: "We couldn't find that section." },
  'section.backHome': { ar: 'العودة للرئيسية', en: 'Back home' },
  'a11y.opensSection': { ar: 'يفتح هذا القسم', en: 'Opens this section' },
  'a11y.opensLesson': { ar: 'يفتح هذا الدرس', en: 'Opens this lesson' },
  'a11y.videoPlayer': { ar: 'مشغّل الفيديو', en: 'Video player' },
  'lesson.video': { ar: 'فيديو', en: 'Video' },
  'lesson.game': { ar: 'لعبة', en: 'Game' },
  'game.loading': { ar: 'جارٍ تحضير اللعبة…', en: 'Getting the game ready…' },
  'game.loadError': {
    ar: 'تعذّر تحميل اللعبة. حاول لاحقًا.',
    en: "We couldn't load this game. Please try again later.",
  },
  'a11y.game': { ar: 'اللعبة', en: 'Game' },
  'lesson.notFound': { ar: 'لم نجد هذا الدرس.', en: "We couldn't find that lesson." },
  'parents.button': { ar: 'للوالدين', en: 'Parents' },
  'parents.title': { ar: 'إعدادات الوالدين', en: 'Parent settings' },
  'parents.age': { ar: 'عمر الطفل', en: "Child's age" },
  'parents.language': { ar: 'اللغة', en: 'Language' },
  'parents.limit': { ar: 'وقت الشاشة اليومي', en: 'Daily screen time' },
  'parents.limitOff': { ar: 'بلا حد', en: 'No limit' },
  'parents.minutes': { ar: 'دقيقة', en: 'min' },
  'parents.usedToday': { ar: 'وقت اللعب اليوم', en: 'Played today' },
  'gate.title': { ar: 'للوالدين فقط', en: 'For parents only' },
  'gate.question': { ar: 'كم يساوي', en: 'What is' },
  'gate.wrong': { ar: 'ليست صحيحة. إليك سؤالًا آخر.', en: 'Not quite. Here is another question.' },
  'timeUp.title': { ar: 'وقت الراحة!', en: 'Time for a break!' },
  'timeUp.body': {
    ar: 'تعلّمت كثيرًا اليوم. نراك غدًا!',
    en: 'You learned a lot today. See you tomorrow!',
  },
  'timeUp.extra': { ar: '١٥ دقيقة إضافية', en: '15 more minutes' },
  'legal.privacy': { ar: 'سياسة الخصوصية', en: 'Privacy policy' },
  'legal.terms': { ar: 'شروط الاستخدام', en: 'Terms of use' },
  'common.back': { ar: 'رجوع', en: 'Back' },
  /** Label of the switch button: always written in the language it switches TO. */
  'language.switch': { ar: 'English', en: 'العربية' },
  'a11y.switchLanguage': { ar: 'Switch to English', en: 'التبديل إلى العربية' },
} as const satisfies Record<string, LocalizedText>;

export type MessageKey = keyof typeof messages;

export function translate(language: Language, key: MessageKey): string {
  return messages[key][language];
}

export const messageKeys = Object.keys(messages) as MessageKey[];
