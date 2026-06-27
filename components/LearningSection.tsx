import Eyebrow from "./Eyebrow";

/** מקטע "מה למדנו" — תוכן פדגוגי */
export default function LearningSection() {
  const cards = [
    {
      icon: "🧠",
      title: "מהי הטיה אלגוריתמית?",
      body: "הטיה אלגוריתמית מתרחשת כאשר מערכת AI מקבלת החלטות שמעדיפות או פוגעות בקבוצה מסוימת — בגלל הנתונים שעליהם אומנה, בחירת המשתנים, או המשקלים שניתנו להם. המודל אינו 'מבין' הוגנות; הוא מזהה דפוסים.",
    },
    {
      icon: "🔁",
      title: "איך היא נוצרת?",
      body: "מודל לומד מנתונים היסטוריים. אם בעבר קבוצה מסוימת קיבלה פחות אישורים, המודל ילמד לשכפל את הדפוס הזה. משתנה שנראה 'עסקי' (אזור מגורים, מוסד לימודים, ערוץ פנייה) יכול לשמש Proxy למאפיין רגיש.",
    },
    {
      icon: "📉",
      title: "למה זה מסוכן בעסקים?",
      body: "החלטות אוטומטיות מתקבלות בקנה מידה גדול ובמהירות. הטיה קטנה במודל מתורגמת לאלפי החלטות לא הוגנות — באשראי, גיוס, תמחור ושירות. זו חשיפה משפטית, רגולטורית ותדמיתית, ולא רק בעיה טכנית.",
    },
    {
      icon: "🛡️",
      title: "איך מצמצמים את הסיכון?",
      body: "שקיפות בהסבר ההחלטה, השוואה בין מקרים דומים, בדיקת המשתנים והמשקלים, הפחתת משקל למשתני Proxy, ובקרה אנושית בהחלטות רגישות. כפי שראיתם — הפחתת משקל אחת צמצמה את הפער דרמטית.",
    },
  ];

  return (
    <section id="learn" className="scroll-mt-8">
      <div className="mb-8 text-center">
        <Eyebrow className="text-center">Deep Dive · הבנת ההטיה</Eyebrow>
        <h2 className="mt-2 text-3xl font-bold tracking-tight text-ink">
          מה למדנו?
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-slate-600">
          ארבע נקודות מפתח להבנת המושג והשלכותיו בעולם העסקי.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {cards.map((card) => (
          <article
            key={card.title}
            className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card transition-shadow hover:shadow-card-hover"
          >
            <span
              className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-2xl"
              aria-hidden
            >
              {card.icon}
            </span>
            <h3 className="mt-4 text-lg font-bold text-slate-900">
              {card.title}
            </h3>
            <p className="mt-2 leading-relaxed text-slate-600">{card.body}</p>
          </article>
        ))}
      </div>

      <div className="mt-6 rounded-lg border-r-4 border-brand-500 bg-brand-50/60 p-6">
        <h3 className="text-lg font-bold text-ink">הלקח המרכזי</h3>
        <p className="mt-2 leading-relaxed text-slate-600">
          מודל AI אינו מספיק בפני עצמו. ארגונים צריכים לבדוק את ההחלטות, להשוות
          בין מקרים דומים, להבין אילו משתנים משפיעים על התוצאה, ולהפעיל בקרה
          אנושית — במיוחד בהחלטות רגישות שמשפיעות על חייהם של אנשים.
        </p>
      </div>
    </section>
  );
}
