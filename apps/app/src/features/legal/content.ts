import type { Language } from '@fanoos/i18n';

/**
 * Privacy policy and terms, in both languages. Written to match what the app actually does
 * today; update it in the same pull request as any change to data handling.
 * DRAFT: to be reviewed by a lawyer before launch (company name, address and governing law).
 */
export const LEGAL_CONTACT = 'privacy@fanoos.app';
export const LEGAL_UPDATED = '2026-12-02';
/** Keeps Latin text (email, date) left-to-right inside Arabic sentences. */
const ltr = (text: string) => `\u2066${text}\u2069`;

export interface LegalSection {
  readonly heading: string;
  readonly body: readonly string[];
}

export interface LegalPage {
  readonly title: string;
  readonly sections: readonly LegalSection[];
}

export type LegalPageId = 'privacy' | 'terms';

export const LEGAL: Record<LegalPageId, Record<Language, LegalPage>> = {
  privacy: {
    en: {
      title: 'Privacy policy',
      sections: [
        {
          heading: 'In short',
          body: [
            'Fanoos is a free learning app for children aged 3 to 9. We do not collect personal information from children. There are no ads, no trackers, no chat and no purchases in the app.',
          ],
        },
        {
          heading: 'What stays on your device',
          body: [
            'The app saves a few settings on this device only: the age group a parent chooses (3–5, 6–7 or 8–9), the language, the stars earned in each lesson, and the daily screen-time limit with today’s minutes. We never ask for or store a child’s name, birth date, photo, voice, location or contacts.',
            'This information is not sent to us or anyone else. Deleting the app (or clearing the website’s data in the browser) removes it.',
          ],
        },
        {
          heading: 'Loading lessons and videos',
          body: [
            'To show lessons, the app downloads them from the services we use to host content: Sanity (lesson lists), Mux (video streaming) and our game file host. Like any website, these services receive the technical details needed to deliver a file, such as the device’s IP address and type. They process it on our behalf only to deliver content. Video viewing statistics are switched off.',
          ],
        },
        {
          heading: 'Games',
          body: [
            'Games run in a closed space inside the app and cannot connect to the internet, open links or collect information. Each game file is checked before it runs.',
          ],
        },
        {
          heading: 'Children’s privacy laws',
          body: [
            'We design Fanoos to meet children’s privacy rules including COPPA (United States), the GDPR and the UK Age Appropriate Design Code, and the data protection laws of Egypt, Saudi Arabia and the United Arab Emirates.',
          ],
        },
        {
          heading: 'Parent accounts (coming later)',
          body: [
            'If we add optional parent accounts, only the parent’s sign-in details and the family’s progress would be stored, and we will update this policy and ask for consent before anything changes.',
          ],
        },
        {
          heading: 'Contact',
          body: [`Questions or requests: ${LEGAL_CONTACT}. Last updated ${LEGAL_UPDATED}.`],
        },
      ],
    },
    ar: {
      title: 'سياسة الخصوصية',
      sections: [
        {
          heading: 'باختصار',
          body: [
            'فانوس تطبيق تعليمي مجاني للأطفال من ٣ إلى ٩ سنوات. لا نجمع أي معلومات شخصية من الأطفال. لا توجد إعلانات ولا أدوات تتبّع ولا محادثات ولا مشتريات داخل التطبيق.',
          ],
        },
        {
          heading: 'ما يُحفظ على جهازك فقط',
          body: [
            'يحفظ التطبيق بعض الإعدادات على هذا الجهاز فقط: الفئة العمرية التي يختارها الوالدان (٣–٥ أو ٦–٧ أو ٨–٩)، واللغة، والنجوم في كل درس، وحدّ وقت الشاشة اليومي ودقائق اليوم. لا نطلب ولا نحفظ اسم الطفل أو تاريخ ميلاده أو صورته أو صوته أو موقعه أو جهات الاتصال.',
            'هذه المعلومات لا تُرسل إلينا ولا إلى أي جهة أخرى. حذف التطبيق (أو مسح بيانات الموقع في المتصفح) يزيلها.',
          ],
        },
        {
          heading: 'تحميل الدروس والفيديوهات',
          body: [
            'لعرض الدروس، يحمّلها التطبيق من الخدمات التي نستضيف عليها المحتوى: Sanity (قوائم الدروس) وMux (بث الفيديو) وخادم ملفات الألعاب. مثل أي موقع، تتلقى هذه الخدمات التفاصيل التقنية اللازمة لإيصال الملف، مثل عنوان IP للجهاز ونوعه، وتعالجها نيابةً عنا لإيصال المحتوى فقط. إحصاءات مشاهدة الفيديو معطّلة.',
          ],
        },
        {
          heading: 'الألعاب',
          body: [
            'تعمل الألعاب في مساحة مغلقة داخل التطبيق، ولا يمكنها الاتصال بالإنترنت أو فتح روابط أو جمع معلومات. يُفحص كل ملف لعبة قبل تشغيله.',
          ],
        },
        {
          heading: 'قوانين خصوصية الأطفال',
          body: [
            'صمّمنا فانوس ليتوافق مع قواعد خصوصية الأطفال، ومنها قانون COPPA الأمريكي، واللائحة الأوروبية GDPR، ودليل التصميم المناسب للعمر في المملكة المتحدة، وقوانين حماية البيانات في مصر والسعودية والإمارات.',
          ],
        },
        {
          heading: 'حسابات الوالدين (لاحقًا)',
          body: [
            'إذا أضفنا حسابات اختيارية للوالدين، فسيُحفظ فقط بيانات دخول الوالد وتقدّم العائلة، وسنحدّث هذه السياسة ونطلب الموافقة قبل أي تغيير.',
          ],
        },
        {
          heading: 'تواصل معنا',
          body: [`للأسئلة أو الطلبات: ${ltr(LEGAL_CONTACT)}. آخر تحديث ${ltr(LEGAL_UPDATED)}.`],
        },
      ],
    },
  },
  terms: {
    en: {
      title: 'Terms of use',
      sections: [
        {
          heading: 'Using Fanoos',
          body: [
            'Fanoos is free for personal, educational use by families and teachers. A parent or guardian should set up the app and choose its settings.',
          ],
        },
        {
          heading: 'Our content',
          body: [
            'Lessons, videos, games, characters and the Fanoos name and lantern belong to Fanoos or its partners. Please do not copy, sell or republish them without permission.',
          ],
        },
        {
          heading: 'Fair use',
          body: [
            'Do not try to break, copy or interfere with the app, the website or the services behind them.',
          ],
        },
        {
          heading: 'No guarantees',
          body: [
            'We work hard to keep Fanoos accurate, safe and available, but the app is provided as it is, without warranties, to the extent the law allows.',
          ],
        },
        {
          heading: 'Changes',
          body: [
            `We may update these terms; the date below shows the latest version. Contact: ${LEGAL_CONTACT}. Last updated ${LEGAL_UPDATED}.`,
          ],
        },
      ],
    },
    ar: {
      title: 'شروط الاستخدام',
      sections: [
        {
          heading: 'استخدام فانوس',
          body: [
            'فانوس مجاني للاستخدام الشخصي والتعليمي للعائلات والمعلّمين. يُفضّل أن يقوم أحد الوالدين أو ولي الأمر بإعداد التطبيق واختيار إعداداته.',
          ],
        },
        {
          heading: 'محتوانا',
          body: [
            'الدروس والفيديوهات والألعاب والشخصيات واسم فانوس والفانوس نفسه ملك لفانوس أو لشركائه. نرجو عدم نسخها أو بيعها أو إعادة نشرها دون إذن.',
          ],
        },
        {
          heading: 'الاستخدام العادل',
          body: [
            'لا تحاول تعطيل التطبيق أو الموقع أو الخدمات التي تشغّلهما أو نسخها أو التلاعب بها.',
          ],
        },
        {
          heading: 'دون ضمانات',
          body: [
            'نبذل جهدنا ليبقى فانوس دقيقًا وآمنًا ومتاحًا، لكن التطبيق يُقدَّم كما هو ودون ضمانات، بالقدر الذي يسمح به القانون.',
          ],
        },
        {
          heading: 'التغييرات',
          body: [
            `قد نحدّث هذه الشروط، ويوضح التاريخ أدناه آخر نسخة. للتواصل: ${ltr(LEGAL_CONTACT)}. آخر تحديث ${ltr(LEGAL_UPDATED)}.`,
          ],
        },
      ],
    },
  },
};
