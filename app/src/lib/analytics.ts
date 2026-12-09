import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from './firebase';

export async function logPageview(siteId: string): Promise<void> {
  try {
    // One session ID per browser tab session — used to count unique visitors
    let sessionId = sessionStorage.getItem('_fv_sid');
    if (!sessionId) {
      sessionId = Math.random().toString(36).slice(2) + Date.now().toString(36);
      sessionStorage.setItem('_fv_sid', sessionId);
    }

    const referrerHost = (() => {
      try { return document.referrer ? new URL(document.referrer).hostname.replace('www.', '') : ''; }
      catch { return ''; }
    })();

    await addDoc(collection(db, 'pageviews'), {
      siteId,
      path: window.location.pathname || '/',
      referrer: referrerHost,
      sessionId,
      timestamp: serverTimestamp(),
    });
  } catch {
    // Silent fail — never break the user experience for analytics
  }
}
