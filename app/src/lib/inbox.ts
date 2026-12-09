import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { db } from './firebase';

// Lauren O'Reilly's tenant id in /tenants/. Pinned here so contact form
// submissions on itslaurenoreilly.com land in her admin-panel inbox and
// trigger aiAutoReplyMessage. Keep in sync with seed-knowledge.mjs.
export const LAUREN_TENANT_ID = '1ibQwbtxvk3BGcBOeZA4';

export type InboundChannel = 'website' | 'widget' | 'chat' | 'email';

export interface InboundPayload {
  /** Visitor's name. Stored as customerName so it shows up in the admin inbox UI. */
  name?: string;
  /** Visitor's email. Stored on customerEmail. */
  email?: string;
  /** Optional taxonomy: partnership / sponsorship / guest / general. */
  enquiryType?: string;
  /** The actual message body — required, capped at ~5kB by firestore rules. */
  body: string;
  /** Where the message came from. Defaults to 'website'. */
  source?: InboundChannel;
}

/**
 * Drop a customer-facing message into Lauren's tenant inbox.
 * Returns the new doc id so callers can show "Reference #abcd…" if they want.
 *
 * This function is intentionally fire-and-await — it surfaces the actual
 * Firestore error to callers so they can render a proper retry CTA instead
 * of silently swallowing the error and pretending the message arrived.
 */
export async function sendInboundMessage(p: InboundPayload, tenantId: string = LAUREN_TENANT_ID) {
  const body = (p.body || '').trim();
  if (!body) throw new Error('Message body cannot be empty.');

  const ref = await addDoc(collection(db, 'tenants', tenantId, 'messages'), {
    direction: 'inbound',
    status: 'unread',
    source: p.source || 'website',
    body,
    customerName: (p.name || '').trim() || 'Anonymous visitor',
    customerEmail: (p.email || '').trim() || null,
    enquiryType: (p.enquiryType || '').trim() || null,
    channel: 'website',
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
  return ref.id;
}
