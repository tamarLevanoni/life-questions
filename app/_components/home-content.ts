import { SHOP_URL } from '@/lib/config/shop';
import { TEACHERS_GROUP_URL, WHATSAPP_GROUP_URL } from '@/lib/config/whatsapp';

const descriptionLead = 'מאגר של ';
const descriptionHighlight = 'יותר מ־1,000 סיפורים קצרים מהחיים';
const descriptionRest = '. בכל סיפור שאלה הלכתית, תשובה ברורה ומקורות בגמרא ובשולחן ערוך. מוכן לשיעור בכיתה, לשולחן השבת וללימוד.';

/** Approved homepage copy. Stories, books and topics come from the existing app-data store. */
export const HOME_CONTENT = {
  hero: {
    titleLines: ['מחברים את השולחן ערוך', 'לחיי המעשה'],
    description: `${descriptionLead}${descriptionHighlight}${descriptionRest}`,
    descriptionLead,
    descriptionHighlight,
    descriptionRest,
    search: {
      label: 'חיפוש סיפור',
      placeholder: 'מה קרה? למשל: מצאתי ארנק ברחוב',
      button: 'מצאו לי סיפור',
    },
    offers: [
      { lead: '1,000+', text: 'סיפורים ושאלות' },
      { lead: 'סרטונים', text: 'להקרנה בכיתה' },
      { lead: 'חיפוש', text: 'לפי גמרא ושו״ע' },
      { lead: 'שאלה שבועית', text: 'עם הגרלה' },
    ],
    stamp: { small: 'הכול', label: 'חינם', ring: 'סיפורים · סרטונים · ללא תשלום · עם הרשמה ·' },
    illustration: {
      story: 'סיפור מהחיים',
      law: { lead: 'וזה מה שאומרת', emphasis: 'ההלכה' },
    },
  },
  audience: {
    title: 'למי זה מתאים?',
    hint: 'בחרו, ותראו מה מחכה לכם באתר',
    teacherTag: 'במיוחד בשבילכם',
    items: [
      {
        key: 'teachers', label: 'מורים ומחנכים',
        heading: 'למורים ומחנכים: שיעור מוכן ב־5 דקות',
        points: [
          'סיפור קצר לפתיחת שיעור, עם שאלה לדיון',
          'סרטונים קצרים להקרנה בכיתה',
          'חיפוש לפי דף גמרא או סימן בשו״ע',
          'קבוצת מורים בוואטסאפ עם רעיונות לשיעורים',
        ],
        cta: { label: 'לחיפוש סיפורים', href: '/search' },
      },
      {
        key: 'parents', label: 'הורים ומשפחות',
        heading: 'להורים: שאלה טובה לשולחן השבת',
        points: [
          'סיפור לכל המשפחה',
          'הילדים מנחשים, ורק אז מגלים את התשובה',
          'שאלה שבועית, עם הגרלה',
          'ברכות, תפילה ושבת בגובה העיניים',
        ],
        cta: { label: 'לסיפור השבוע', href: '#story' },
      },
      {
        key: 'students', label: 'תלמידים ובני נוער',
        heading: 'לתלמידים: המקרים מהעולם שלכם',
        points: ['סיפורים מהעולם שלכם', 'חושבים, עונים ומגלים', 'סרטונים קצרים', 'הלכה בגובה העיניים'],
        cta: { label: 'לשאלה של השבוע', href: '/weekly-question' },
      },
      {
        key: 'learners', label: 'רבנים ולומדים',
        heading: 'לרבנים ולומדים: אוסף מסודר לפי מקור',
        points: ['חיפוש לפי גמרא ושו״ע', 'מקורות לכל תשובה', 'יותר מ־1,000 מקרים', 'בהסכמת גדולי הפוסקים'],
        cta: { label: 'חיפוש לפי מקור', href: '/search?tab=sources' },
      },
    ],
  },
  weeklyStory: {
    eyebrow: 'סיפור השבוע',
    title: 'צופים, חושבים ומגלים',
    playLabel: 'לצפייה בסרטון',
    answerLabel: 'לתשובה',
    allStories: { label: 'לכל הסיפורים', href: '/search' },
  },
  books: {
    eyebrow: 'ספרי הסדרה',
    title: 'חפשו סיפורים לפי ספר',
    description: 'לוחצים על ספר ורואים את כל הסיפורים שבו. כל הסיפורים פתוחים לקריאה, בחינם.',
    sourceTitle: 'מחפשים לפי גמרא או שולחן ערוך?',
    sourceDescription: 'מצאו סיפורים לפי מסכת ודף או סימן וסעיף.',
    sourceCta: { label: 'חיפוש לפי מקור', href: '/search?tab=sources' },
    numberedBookPrefix: 'ספר',
  },
  examples: {
    eyebrow: 'דוגמאות מהאוסף',
    title: 'איך בנוי כל סיפור?',
    description: 'סיפור קצר, שאלה אחת, ותשובה עם מקורות.',
    steps: [
      { title: 'סיפור', description: 'סיפור קצר מהחיים' },
      { title: 'שאלה', description: 'התמודדות עם השאלה' },
      { title: 'תשובה', description: 'גילוי התשובה הקצרה' },
      { title: 'הרחבה', description: 'העמקה במקורות' },
    ],
  },
  weeklyQuestion: {
    title: 'השאלה השבועית',
    description: 'עונים נכון על השאלה השבועית ונכנסים להגרלה. התשובה מתפרסמת בשבוע הבא בקבוצת הוואטסאפ.',
    cta: { label: 'לשאלה של השבוע', href: '/weekly-question' },
  },
  whatsapp: {
    eyebrow: 'קהילה בוואטסאפ',
    titleLines: ['סיפור חדש כל שבוע,', 'ישר לטלפון.'],
    description: 'הצטרפו לקבוצה הכללית או לקבוצת המורים וקבלו סיפורים ושאלות לדיון.',
    points: ['סיפור השבוע', 'רעיונות לשיעורים למורים', 'אפשרות לשאול דיינים'],
    ctas: [
      { label: 'לקבוצת המורים', href: TEACHERS_GROUP_URL },
      { label: 'לקבוצה הכללית', href: WHATSAPP_GROUP_URL },
    ],
    chat: {
      name: 'שאלות מהחיים · מורים', description: 'מורים ומחנכים',
      messages: [
        { author: 'admin', text: 'סיפור השבוע עלה 🎉' },
        { author: 'admin', text: 'שאלה לפתיחת השיעור: מה הייתם פוסקים?' },
        { author: 'teacher', text: 'השתמשתי בסיפור בכיתה — התפתח דיון מצוין!' },
        { author: 'admin', text: 'זמן שאלות לדיינים נפתח. מוזמנים לשלוח שאלות.' },
      ],
    },
  },
  shop: {
    eyebrow: 'חנות הספרים',
    titleLines: ['הסדרה המודפסת,', 'על המדף שלכם'],
    description: 'כל הסיפורים מהאתר, מסודרים לפי נושא בספרים מעוצבים. לבית, לכיתה או למתנה. יש גם הנחות למארזים.',
    booksLabel: 'ספרים בסדרה',
    stories: { value: '1,000+', label: 'סיפורים ושאלות' },
    topics: { value: '50+', label: 'נושאים' },
    cta: { label: 'לחנות הספרים', href: SHOP_URL },
  },
  about: {
    eyebrow: 'מי אנחנו',
    quote: 'מי שלומד דיני ממונות מרגיש ממש איך התורה נכנסת לתוך חיי המעשה שלנו. נטיית הלב שלי היא להפוך את הלימוד התאורטי למעשי וממשי.',
    author: 'הרב איתן שנרב', role: 'מחבר הסדרה',
    description: 'הסיפורים נכתבו בבית המדרש, מתוך שאלות שהתעוררו בלימוד ושאלות של תלמידי הישיבה התיכונית.',
    cta: { label: 'עוד על הסדרה', href: '/about' },
    approbationsPrefix: 'בהסכמת',
    approbations: ['הרב זילברשטיין', 'הרב רימון', 'הרב אלגאזי', 'הרב ויצמן'],
  },
  faq: {
    title: 'שאלות שחוזרות אלינו',
    items: [
      {
        question: 'זה באמת בחינם?',
        answer: [
          'כן. כל הסיפורים, התשובות, המקורות והסרטונים באתר פתוחים לכולם, בלי תשלום. רק הספרים המודפסים נמכרים ',
          { label: 'בחנות', href: SHOP_URL },
          '.',
        ],
      },
      {
        question: 'צריך להירשם כדי לקרוא?',
        answer: ['כן. ההרשמה בחינם ונדרשת לחיפוש סיפורים ולקריאת הרחבות.'],
      },
      {
        question: 'אפשר להשתמש בסיפורים בשיעור?',
        answer: [
          'בשמחה. בשביל זה הם נכתבו. ',
          { label: 'בקבוצת המורים בוואטסאפ', href: TEACHERS_GROUP_URL },
          ' יש גם רעיונות לשיעורים.',
        ],
      },
      {
        question: 'אפשר לשאול שאלה משלי?',
        answer: [
          'כן. ',
          { label: 'בקבוצות הוואטסאפ', href: '#whatsapp' },
          ' יש זמנים קבועים לשאלות, ודיינים עונים עליהן. אפשר גם ',
          { label: 'לכתוב לנו ישירות', href: '/contact' },
          '.',
        ],
      },
    ],
  },
} as const;
