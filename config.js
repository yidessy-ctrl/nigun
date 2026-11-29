// =====================================================================
//  הגדרות החיבור ל-Supabase: זה הקובץ היחיד שצריך לערוך.
//
//  איפה מוצאים את שני הערכים:
//  Supabase  ←  הפרויקט שלך  ←  Project Settings (גלגל שיניים)  ←  API
//    1. "Project URL"  →  מדביקים בין הגרשיים ב-url
//    2. "anon public"  (בחלק Project API keys)  →  מדביקים ב-key
//
//  חשוב:
//  - משתמשים רק ב-anon public. אף פעם לא ב-service_role (זה מפתח סודי).
//  - משאירים את הגרשיים סביב הערך, ובלי רווחים בהתחלה או בסוף.
//  - אין צורך בשום דבר אחר: לא בסיסמת המסד ולא ב-JWT secret.
// =====================================================================
window.APP_CONFIG = {
  url: "https://izfdvxtqkzcskcyxlyrh.supabase.co",   // כתובת הפרויקט
  key: "sb_publishable_E1FfFUSownRRajuhwgSOMA_4c9iWnEm"    // המפתח הניתן לפרסום (publishable)
};
