"use client";

// ===================================================================
// Anonymous session id (client-side only)
// מזהה סשן אנונימי — נשמר ב-localStorage, ללא מידע אישי
// ===================================================================

const STORAGE_KEY = "ai-decision-lab:session-id";

/**
 * מחזיר מזהה סשן אנונימי קבוע למכשיר. אין כאן שום מידע אישי —
 * רק UUID אקראי שמאפשר לספור הרצות ייחודיות.
 */
export function getAnonymousSessionId(): string {
  if (typeof window === "undefined") return "server";
  try {
    let id = window.localStorage.getItem(STORAGE_KEY);
    if (!id) {
      id = crypto.randomUUID();
      window.localStorage.setItem(STORAGE_KEY, id);
    }
    return id;
  } catch {
    // אם localStorage חסום (מצב פרטי וכו') — מזהה חד-פעמי
    return crypto.randomUUID();
  }
}
