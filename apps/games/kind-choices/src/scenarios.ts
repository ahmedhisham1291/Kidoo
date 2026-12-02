import type { Bilingual } from '@fanoos/game-kit';

export interface Scenario {
  readonly id: string;
  readonly question: Bilingual;
  readonly kind: Bilingual;
  readonly unkind: Bilingual;
  /** Said after the kind choice, so the child learns why. */
  readonly why: Bilingual;
}

export const SCENARIOS: readonly Scenario[] = [
  {
    id: 'fell',
    question: {
      ar: 'صديقك وقع على الأرض. ماذا تفعل؟',
      en: 'Your friend fell down. What do you do?',
    },
    kind: { ar: 'أساعده على النهوض', en: 'Help them get up' },
    unkind: { ar: 'أضحك عليه', en: 'Laugh at them' },
    why: { ar: 'مساعدة الآخرين تُظهر أننا نهتم بهم.', en: 'Helping shows we care about others.' },
  },
  {
    id: 'toy',
    question: {
      ar: 'أخوك يلعب بلعبة تريدها. ماذا تفعل؟',
      en: 'Your brother has a toy you want. What do you do?',
    },
    kind: { ar: 'أطلب بلطف: هل يمكنني أن ألعب؟', en: 'Ask nicely: "Can I have a turn, please?"' },
    unkind: { ar: 'آخذها منه بالقوة', en: 'Grab it from him' },
    why: { ar: 'الطلب بلطف يجعل الجميع سعداء.', en: 'Asking nicely makes everyone happy.' },
  },
  {
    id: 'gift',
    question: {
      ar: 'أعطاك أحدهم هدية. ماذا تقول؟',
      en: 'Someone gives you a present. What do you say?',
    },
    kind: { ar: 'شكرًا لك!', en: '"Thank you!"' },
    unkind: { ar: 'لا أقول شيئًا', en: 'Say nothing' },
    why: { ar: 'كلمة شكرًا تُسعد من أعطاك.', en: '"Thank you" makes the giver happy.' },
  },
  {
    id: 'bump',
    question: {
      ar: 'اصطدمت بشخص دون قصد. ماذا تفعل؟',
      en: 'You bump into someone by accident. What do you do?',
    },
    kind: { ar: 'أقول: آسف!', en: 'Say "Sorry!"' },
    unkind: { ar: 'أمشي بعيدًا', en: 'Walk away' },
    why: { ar: 'الاعتذار يُصلح الخطأ.', en: 'Saying sorry makes things right.' },
  },
  {
    id: 'bags',
    question: {
      ar: 'جدتك تحمل أكياسًا ثقيلة. ماذا تفعل؟',
      en: 'Grandma is carrying heavy bags. What do you do?',
    },
    kind: { ar: 'أساعدها في حمل كيس', en: 'Help carry a bag' },
    unkind: { ar: 'أكمل اللعب', en: 'Keep playing' },
    why: { ar: 'نساعد الكبار ونحترمهم.', en: 'We help and respect older people.' },
  },
  {
    id: 'plate',
    question: { ar: 'انتهيت من الأكل. ماذا تفعل؟', en: 'You finished eating. What do you do?' },
    kind: { ar: 'أرفع طبقي وأنظف مكاني', en: 'Clear my plate and clean up' },
    unkind: { ar: 'أترك الفوضى', en: 'Leave the mess' },
    why: { ar: 'النظافة من الأخلاق الحميدة.', en: 'Keeping things clean is good manners.' },
  },
  {
    id: 'new-child',
    question: {
      ar: 'طفل جديد يجلس وحده. ماذا تفعل؟',
      en: 'A new child is sitting alone. What do you do?',
    },
    kind: { ar: 'أدعوه ليلعب معنا', en: 'Invite them to play' },
    unkind: { ar: 'أتجاهله', en: 'Ignore them' },
    why: { ar: 'الصداقة تبدأ بدعوة لطيفة.', en: 'Friendship starts with a kind invitation.' },
  },
  {
    id: 'listen',
    question: { ar: 'شخص يتكلم معك. ماذا تفعل؟', en: 'Someone is talking to you. What do you do?' },
    kind: { ar: 'أستمع إليه بهدوء', en: 'Listen quietly' },
    unkind: { ar: 'أصرخ وأقاطعه', en: 'Shout and interrupt' },
    why: { ar: 'الاستماع احترام للآخرين.', en: 'Listening shows respect.' },
  },
];
