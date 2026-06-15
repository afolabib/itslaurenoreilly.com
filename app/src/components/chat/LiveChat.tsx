import { useState, useEffect, useRef, useCallback } from 'react';
import { Send, Loader2, Sparkles, X, Calendar, Mic2, Handshake, HelpCircle, AlertCircle, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import ReactMarkdown from 'react-markdown';
import { sendInboundMessage } from '@/lib/inbox';

// ── Types ──────────────────────────────────────────────────────────────

interface Message {
  role: 'user' | 'assistant' | 'system';
  content: string;
  quickReplies?: QuickReply[];
  status?: 'success' | 'error';
}

interface QuickReply {
  label: string;
  value: string;
}

interface CapturedRecord {
  id: string;
  type: 'booking' | 'enquiry' | 'complaint' | 'lead';
  name?: string;
  email?: string;
  company?: string;
  requestType?: string;
  date?: string;
  budget?: string;
  details?: string;
  status: 'pending' | 'submitted' | 'escalated';
  timestamp: string;
  conversation: { role: string; content: string }[];
}

interface Props {
  onClose?: () => void;
  primaryColor?: string;
  greeting?: string;
}

// ── Typing indicator ───────────────────────────────────────────────────

function TypingIndicator({ color = '#C1122F' }: { color?: string }) {
  return (
    <div className="flex items-center gap-1.5 px-1">
      {[0, 1, 2].map(i => (
        <motion.div
          key={i}
          className="w-1.5 h-1.5 rounded-full"
          style={{ background: color }}
          animate={{ y: [0, -4, 0], opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 0.6, delay: i * 0.15, repeat: Infinity }}
        />
      ))}
    </div>
  );
}

// ── Status badge ───────────────────────────────────────────────────────

function StatusBadge({ status }: { status: 'success' | 'error' }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold mt-1.5"
      style={{
        background: status === 'success' ? '#ECFDF5' : '#FEF2F2',
        color: status === 'success' ? '#059669' : '#DC2626',
        border: `1px solid ${status === 'success' ? '#A7F3D0' : '#FECACA'}`,
      }}
    >
      {status === 'success' ? <CheckCircle2 size={10} /> : <AlertCircle size={10} />}
      {status === 'success' ? 'Request logged' : 'Needs attention'}
    </motion.div>
  );
}


// ── Initial actions ────────────────────────────────────────────────────

const INITIAL_ACTIONS = [
  { label: 'Book Lauren', value: 'I want to book Lauren for an event', icon: Calendar },
  { label: 'Partnership', value: 'I want to discuss a brand partnership', icon: Handshake },
  { label: 'Podcast', value: 'Tell me about the podcast and how to be a guest', icon: Mic2 },
  { label: 'Ask Anything', value: 'I have a question', icon: HelpCircle },
];

// ── Freemi Cloud Function chat ─────────────────────────────────────────
// The Freemi widgetChat endpoint resolves accountId by checking, in order:
//   1. `accountId` (preferred — explicit, never ambiguous)
//   2. `widgetId` (legacy — strips "-widget-1" suffix; this fails for
//      accounts whose slug doesn't match the suffix pattern, e.g.
//      "lauren-oreilly-widget-1" would resolve to "lauren-oreilly" but
//      the historical "lauren-widget-1" resolves to "lauren" which
//      doesn't exist. We send BOTH so the resolver picks the explicit one.)
const ACCOUNT_ID = 'lauren-oreilly';
const BOT_ID = 'itslaurenoreilly';
const WIDGET_ID = 'lauren-widget-1';
const FREEMI_CHAT_URL = 'https://us-central1-freemi-3f7c7.cloudfunctions.net/widgetChat';

function getSessionId(): string {
  let sid = sessionStorage.getItem('freemi_session_id');
  if (!sid) {
    sid = `sess_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
    sessionStorage.setItem('freemi_session_id', sid);
  }
  return sid;
}

async function freemiChat(message: string, history: Message[]): Promise<string> {
  const sessionId = getSessionId();
  const historyPayload = history
    .filter(m => m.role !== 'system')
    .slice(-19)
    .map(m => ({ role: m.role as 'user' | 'assistant', content: m.content }));

  const res = await fetch(FREEMI_CHAT_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      accountId: ACCOUNT_ID,
      botId: BOT_ID,
      widgetId: WIDGET_ID, // legacy fallback for older function builds
      message,
      sessionId,
      history: historyPayload,
    }),
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    if (res.status === 429) return err.reply || "I'm not available right now — please contact us directly.";
    throw new Error(`API error ${res.status}`);
  }

  const data = await res.json();
  return data.reply || getFallbackResponse(message);
}

// ── Fallback responses ─────────────────────────────────────────────────
// Used only when the live widgetChat endpoint is unreachable (timeout, 429,
// network error). Mirrors the live agent's voice and knowledge so the
// visitor still gets a useful, on-brand answer.

const LAUREN_FALLBACK_KB = {
  email: 'hello@laurenoreilly.ie',
  bookingEmail: 'hello@thewellnessscript.com',
  location: 'Dublin, Ireland',
  audience: '50,000+ monthly listeners',
  podcast: 'The Wellness Script — weekly evidence-based health podcast',
  topics: 'health literacy, evidence-based wellness, women\'s health, pharmacy innovation',
  press: 'The Irish Times, Irish Independent, IMAGE, VIP, RTÉ Today Show',
  geoInPerson: 'Ireland, UK, EU',
  geoVirtual: 'worldwide',
  responseTime: 'within 24 hours on business days',
};

function getFallbackResponse(input: string): string {
  const q = input.toLowerCase().trim();

  // Greetings — keep short, warm, decisive
  if (/^(hi|hey|hello|howdy|yo|hiya|good (morning|afternoon|evening))[\s!.]*$/i.test(q) || q === '') {
    return "Hey — I'm Lauren's concierge. I handle **bookings**, **brand partnerships**, **media requests**, and general questions about her work.\n\nWhat can I help with?";
  }

  // Thanks / closing
  if (q.match(/\b(thanks|thank you|cheers|great|perfect|brilliant|amazing)\b/) && q.length < 40) {
    return "Anytime. I'm here if anything else comes up.";
  }

  // Booking / speaking
  if (q.match(/\b(book|booking|hire|speak|speaking|keynote|panel|workshop|event|talk at)\b/)) {
    return "Let's get that on Lauren's calendar.\n\nWhat type of engagement?\n\n- **Speaking** — keynote, panel, workshop\n- **Media appearance** — TV, radio, print, podcast\n- **Brand partnership** — ambassador, content collab, consulting\n- **Podcast guesting** — Lauren on your show\n\nAnd roughly when are you looking?";
  }

  // Brand partnership / sponsorship
  if (q.match(/\b(partner|partnership|sponsor|sponsorship|brand|collab|collaborat|ambassador|advertise|advertising)\b/)) {
    return "Good. Lauren works selectively with brands whose claims are evidence-based.\n\nTell me:\n\n- The **brand** and **category** (supplements, women's health, food, etc.)\n- The **type** of partnership you're imagining (one-off content, ambassadorship, campaign)\n- **Timeline** — when you'd want to start\n\nI'll route the brief to Lauren's team.";
  }

  // Media / press
  if (q.match(/\b(media|press|interview|comment|quote|journalist|reporter|outlet|publication|newspaper|magazine|radio|tv|television|feature)\b/)) {
    return "On it. Lauren's a regular on RTÉ and takes print/digital press regularly.\n\nI need:\n\n- The **outlet** and your **name**\n- The **angle** and **deadline**\n- The **format** (on-camera, recorded interview, written quote)\n\nMark it URGENT in the subject if it's tight — Lauren often turns around same-day for active contacts.";
  }

  // Podcast — listening
  if (q.match(/\b(listen|where can i|where to|platform|spotify|apple|episode|episodes)\b/) && !q.match(/guest|apply|appear/)) {
    return `**The Wellness Script** — weekly evidence-based health with real experts. ${LAUREN_FALLBACK_KB.audience}.\n\n**Listen on:** Spotify, Apple Podcasts, YouTube (full video), Amazon Music, Google Podcasts, Podimo.\n\nWant a specific topic or episode recommended? Just tell me what you're into.`;
  }

  // Podcast — be a guest on Lauren's
  if (q.match(/\b(guest|apply|appear on|be on|pitch topic|episode pitch)\b/) && q.match(/podcast|wellness script|your show/)) {
    return "Lauren takes guest pitches via the concierge.\n\nSend:\n\n- **Topic** (one paragraph)\n- **Credentials** + LinkedIn\n- Any **commercial affiliations** to disclose\n- **Availability** for the next quarter\n\nPitches are reviewed quarterly. Strong preference for Irish/UK clinicians, researchers, and lived-experience voices.";
  }

  // Podcast — Lauren as guest on their show
  if (q.match(/\b(lauren on|lauren as guest|appear on|be a guest)\b/) && q.match(/\b(your|my|our)\b/)) {
    return "Lauren takes 4–6 guest spots per quarter. Lead time usually 4–6 weeks.\n\nSend:\n\n- **Show name** + audience size\n- **Topic** + format (interview, panel, hot take)\n- **Proposed dates**\n\nI'll route to Lauren and her team.";
  }

  // Pricing / fees
  if (q.match(/\b(price|pricing|cost|rate|rates|fee|fees|charge|how much|budget|quote)\b/)) {
    return "Fees depend on the engagement type, scope, and travel — Lauren reviews each one and quotes directly rather than a flat rate.\n\nTell me the engagement type and a rough date/audience, and I'll get the brief to her for a tailored reply.";
  }

  // Medical / health advice — REDIRECT
  if (q.match(/\b(symptom|diagnos|medicat|drug|dose|dosage|side effect|interaction|treat|cure|prescription|should i take|is it safe|my health|i'm sick|i feel)\b/)) {
    return "I can't help with personal health questions through this channel — Lauren doesn't do consultations here, and I'd be the wrong person to ask anyway.\n\nFor personal health:\n\n- Speak to your **pharmacist** (no appointment, free, expert on meds and interactions)\n- Or your **GP** for diagnosis and treatment\n\nIf you're a **journalist** working on a health story and want Lauren's expert comment, tell me the angle and deadline and I'll route it.";
  }

  // Refund / complaint / unhappy
  if (q.match(/\b(complaint|complain|refund|unhappy|disappoint|bad experience|terrible|awful|scam|rip.?off)\b/)) {
    return "I'm sorry — that's not the experience we want you to have.\n\nTell me what happened, in your own words. I'll get it to Lauren today and she'll reach out directly. What's your **email** so she can?";
  }

  // Location / where based
  if (q.match(/\b(where.*(based|located|live|you|lauren)|dublin|ireland)\b/)) {
    return `Lauren is based in **${LAUREN_FALLBACK_KB.location}**.\n\n- In-person engagements: ${LAUREN_FALLBACK_KB.geoInPerson}\n- Virtual engagements: ${LAUREN_FALLBACK_KB.geoVirtual}\n- Travel costs are quoted separately for in-person events further afield.`;
  }

  // Who is Lauren / background
  if (q.match(/\b(who.*lauren|about lauren|lauren.*who|background|experience|credentials|qualifications|cv|bio)\b/)) {
    return `**Lauren O'Reilly** — qualified pharmacist (MPharm, MPSI), regular health contributor on **RTÉ's Today Show**, and host of **The Wellness Script** podcast. 10+ years in community pharmacy, focused on ${LAUREN_FALLBACK_KB.topics}.\n\nFeatured in: ${LAUREN_FALLBACK_KB.press}.\n\nWant a **speaking** or **media** booking started?`;
  }

  // Services / offerings
  if (q.match(/\b(services|offer|what do you do|what does lauren|how can (you|lauren) help)\b/)) {
    return "Lauren takes on a limited number of engagements each year. All routed through the concierge.\n\n**Speaking** — keynotes, panels, workshops (health literacy, evidence-based wellness, women's health, pharmacy innovation, personal brand for HCPs)\n\n**Brand partnerships** — ambassadorships, content collabs, formulation consulting (evidence-based categories only)\n\n**Media** — TV/radio/print commentary, expert quotes, press features\n\n**Podcast guesting** — Lauren on your show (4–6 spots per quarter)\n\n**The Wellness Script** — guest applications and sponsorship enquiries\n\nWhich one's closest to what you need?";
  }

  // Contact / reach out
  if (q.match(/\b(contact|email|reach|get in touch|talk to|phone|call)\b/)) {
    return `You don't need to email — I can handle most things right here.\n\nIf you do need a direct line: **${LAUREN_FALLBACK_KB.email}**\nFor booking briefs: **${LAUREN_FALLBACK_KB.bookingEmail}**\n\nWhat's the enquiry?`;
  }

  // Response time
  if (q.match(/\b(how (long|soon|quick)|when.*reply|response time|turnaround|turn around|expect to hear)\b/)) {
    return `Standard response: **${LAUREN_FALLBACK_KB.responseTime}**.\n\n- Media with tight deadlines: often **same-day** if marked URGENT\n- Speaking & partnerships: **1–3 business days** for a first reply\n- Sponsorship: **2–5 business days**\n\nWhat are you chasing?`;
  }

  // Default — graceful menu
  return "I can help with:\n\n- **Book Lauren** — speaking, media, brand partnership\n- **The Wellness Script** — listen, apply as guest, sponsor\n- **General questions** — about Lauren, her work, the podcast\n- **Report an issue** — get it to Lauren fast\n\nWhat's closest to what you need?";
}

// ── Record extraction ──────────────────────────────────────────────────

function extractRecord(content: string): Partial<CapturedRecord> | null {
  const jsonMatch = content.match(/```json:record\s*\n([\s\S]*?)\n```/);
  if (!jsonMatch) return null;
  try {
    return JSON.parse(jsonMatch[1]);
  } catch {
    return null;
  }
}

// Format a captured record into a single readable message body. The admin
// dashboard inbox shows the body verbatim, so this is what Lauren will see
// when triaging chat-captured leads.
function formatRecordBody(record: CapturedRecord): string {
  const lines: string[] = [];
  lines.push(`[${record.type.toUpperCase()}] ${record.requestType || record.type}`);
  if (record.company) lines.push(`Company: ${record.company}`);
  if (record.date)    lines.push(`Date: ${record.date}`);
  if (record.budget)  lines.push(`Budget: ${record.budget}`);
  if (record.details) lines.push('', record.details);

  if (record.conversation.length > 0) {
    lines.push('', '── Conversation ──');
    for (const m of record.conversation) {
      const who = m.role === 'user' ? 'Visitor' : 'Lauren AI';
      lines.push(`${who}: ${m.content}`);
    }
  }
  return lines.join('\n');
}

function saveRecord(record: Partial<CapturedRecord>, conversation: Message[]) {
  const fullRecord: CapturedRecord = {
    id: `LOR-${Date.now()}`,
    type: (record.type as CapturedRecord['type']) || 'enquiry',
    name: record.name,
    email: record.email,
    company: record.company,
    requestType: record.requestType,
    date: record.date,
    budget: record.budget,
    details: record.details,
    status: 'submitted',
    timestamp: new Date().toISOString(),
    conversation: conversation.filter(m => m.role !== 'system').map(m => ({ role: m.role, content: m.content })),
  };

  // Persist a local copy first — keeps the chat working even if Firestore
  // is unreachable (offline / blocked / permission error).
  try {
    const existing = JSON.parse(localStorage.getItem('freemi_records') || '[]');
    existing.push(fullRecord);
    localStorage.setItem('freemi_records', JSON.stringify(existing));
  } catch (err) {
    console.warn('[chat] localStorage save failed', err);
  }

  // Fire-and-forget write to Lauren's tenant inbox so the captured record
  // shows up in her admin dashboard with the full conversation. Truncated
  // to ~5kB to satisfy the firestore rule on body size; the local copy
  // keeps the full payload either way.
  const body = formatRecordBody(fullRecord).slice(0, 4900);
  sendInboundMessage({
    name: fullRecord.name || 'Anonymous visitor',
    email: fullRecord.email,
    enquiryType: fullRecord.requestType || fullRecord.type,
    body,
    source: 'chat',
  }).catch(err => {
    // Non-fatal — visitor still got the success state. Log so we can spot
    // permission / config drift in the live console.
    console.warn('[chat] failed to forward record to inbox', err);
  });

  return fullRecord.id;
}

// ── Quick reply extraction ─────────────────────────────────────────────

function extractQuickReplies(content: string): QuickReply[] {
  const replies: QuickReply[] = [];
  const lines = content.split('\n');
  for (const line of lines) {
    // Match: - **Label** or - **Label** — description
    const match = line.match(/^[-•*]\s+\*\*(.+?)\*\*(?:\s*[—–-]\s*(.+))?$/);
    if (match) {
      replies.push({ label: match[1], value: match[1] });
    }
  }
  return replies.length >= 2 && replies.length <= 8 ? replies : [];
}

// ── Clean display content (remove JSON blocks) ────────────────────────

function cleanContent(content: string): string {
  return content.replace(/```json:record\s*\n[\s\S]*?\n```/g, '').trim();
}

// ── Component ──────────────────────────────────────────────────────────

export default function LiveChat({ onClose, primaryColor: colorProp, greeting: greetingProp }: Props) {
  const color = colorProp || '#C1122F';
  const DEFAULT_GREETING = "Welcome. I'm Lauren's AI concierge.\n\nI don't just answer questions — I execute. Bookings, partnerships, enquiries, complaints — handled end-to-end, right here.\n\nWhat do you need?";
  const [messages, setMessages] = useState<Message[]>([
    { role: 'assistant', content: greetingProp || DEFAULT_GREETING },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [showActions, setShowActions] = useState(true);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Update greeting when it loads from Firestore (only if no user messages yet)
  useEffect(() => {
    if (greetingProp && messages.length === 1 && messages[0].role === 'assistant') {
      setMessages([{ role: 'assistant', content: greetingProp }]);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [greetingProp]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = useCallback(async (text?: string) => {
    const messageText = text || input;
    if (!messageText.trim() || loading) return;
    setInput('');
    setShowActions(false);
    const newMessages: Message[] = [...messages, { role: 'user', content: messageText }];
    setMessages(newMessages);
    setLoading(true);

    try {
      const reply = await freemiChat(messageText, messages);
      const quickReplies = extractQuickReplies(reply);

      // Check for structured record in response
      const record = extractRecord(reply);
      let status: 'success' | 'error' | undefined;
      if (record) {
        const refId = saveRecord(record, newMessages);
        status = 'success';
        // Append ref ID to the cleaned content
        const cleanReply = cleanContent(reply);
        const withRef = cleanReply + `\n\n**Reference:** #${refId}`;
        setMessages(prev => [...prev, { role: 'assistant', content: withRef, quickReplies, status }]);
      } else {
        setMessages(prev => [...prev, { role: 'assistant', content: reply, quickReplies, status }]);
      }
    } catch {
      setMessages(prev => [...prev, {
        role: 'assistant',
        content: "Connection issue. But I've captured everything so far — nothing is lost.\n\nTry again, or reach Lauren at **@itslaurenoreilly** on Instagram.",
        status: 'error',
      }]);
    } finally {
      setLoading(false);
      inputRef.current?.focus();
    }
  }, [input, loading, messages]);

  return (
    <div className="flex flex-col h-full w-full md:rounded-2xl overflow-hidden"
      style={{
        background: '#FFFFFF',
        boxShadow: `0 25px 60px ${color}1a, 0 8px 20px rgba(0,0,0,0.05)`,
        border: `1px solid ${color}0f`,
      }}>

      {/* Header */}
      <div className="relative px-5 py-4 flex items-center gap-3 flex-shrink-0"
        style={{ background: `linear-gradient(135deg, ${color} 0%, ${color}cc 100%)` }}>
        <div className="absolute inset-0 opacity-10"
          style={{ backgroundImage: 'radial-gradient(circle at 20% 50%, rgba(255,255,255,0.3), transparent 50%), radial-gradient(circle at 80% 50%, rgba(255,255,255,0.2), transparent 50%)' }} />
        <div className="relative flex items-center gap-3 flex-1">
          <div className="w-9 h-9 rounded-xl flex items-center justify-center"
            style={{ background: 'rgba(255,255,255,0.18)', backdropFilter: 'blur(8px)' }}>
            <Sparkles size={16} className="text-white" />
          </div>
          <div>
            <h3 className="text-white font-bold text-sm tracking-tight">Lauren's Concierge</h3>
            <div className="flex items-center gap-1.5">
              <div className="w-1.5 h-1.5 rounded-full bg-green-300 animate-pulse" />
              <span className="text-white/70 text-[10px] font-medium">Ready to help</span>
            </div>
          </div>
        </div>
        {onClose && (
          <button onClick={onClose}
            className="relative w-8 h-8 rounded-lg flex items-center justify-center text-white/70 hover:text-white hover:bg-white/10 transition-colors z-10">
            <X size={16} />
          </button>
        )}
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-5 space-y-4 min-h-0" style={{ scrollbarWidth: 'thin', background: 'linear-gradient(180deg, #FDF8F6 0%, #FFFFFF 100%)' }}>
        <AnimatePresence initial={false}>
          {messages.filter(m => m.role !== 'system').map((msg, i) => {
            const isUser = msg.role === 'user';
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 8, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className={`flex ${isUser ? 'justify-end' : 'justify-start'} gap-2`}>
                  {!isUser && (
                    <div className="w-7 h-7 rounded-lg flex-shrink-0 flex items-center justify-center mt-0.5"
                      style={{ background: `${color}14`, border: `1px solid ${color}14` }}>
                      <div className="w-2 h-2 rounded-full" style={{ background: color }} />
                    </div>
                  )}
                  <div className="flex flex-col">
                    <div
                      className={`max-w-[82%] px-3.5 py-2.5 text-[13px] leading-relaxed ${
                        isUser
                          ? 'rounded-2xl rounded-br-md text-white font-medium'
                          : 'rounded-2xl rounded-bl-md text-gray-700'
                      }`}
                      style={isUser
                        ? { background: `linear-gradient(135deg, ${color}, ${color}cc)`, boxShadow: `0 2px 8px ${color}40` }
                        : { background: '#fff', border: '1px solid rgba(0,0,0,0.05)', boxShadow: '0 1px 4px rgba(0,0,0,0.03)' }
                      }
                    >
                      {isUser ? (
                        msg.content.split('\n').map((line, j) => (
                          <p key={j} className={j > 0 ? 'mt-2' : ''}>{line}</p>
                        ))
                      ) : (
                        <div className="prose prose-sm max-w-none [&>*:first-child]:mt-0 [&>*:last-child]:mb-0 [&_p]:my-1 [&_ul]:my-1.5 [&_ol]:my-1.5 [&_li]:my-0.5 [&_h1]:text-sm [&_h2]:text-sm [&_h3]:text-xs [&_strong]:text-gray-800 [&_a]:text-[#C1122F]">
                          <ReactMarkdown>{cleanContent(msg.content)}</ReactMarkdown>
                        </div>
                      )}
                    </div>
                    {!isUser && msg.status && <StatusBadge status={msg.status} />}
                  </div>
                </div>

                {/* Quick reply buttons */}
                {!isUser && msg.quickReplies && msg.quickReplies.length > 0 && i === messages.filter(m => m.role !== 'system').length - 1 && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.15 }}
                    className="flex flex-wrap gap-1.5 pl-9 mt-2"
                  >
                    {msg.quickReplies.map((qr) => (
                      <button
                        key={qr.label}
                        onClick={() => handleSend(qr.value)}
                        disabled={loading}
                        className="px-3 py-1.5 rounded-lg text-[11px] font-semibold transition-all hover:scale-[1.03] active:scale-95 disabled:opacity-50"
                        style={{
                          background: '#FFFFFF',
                          color: color,
                          border: `1.5px solid ${color}26`,
                          boxShadow: '0 1px 3px rgba(0,0,0,0.04)',
                        }}
                      >
                        {qr.label}
                      </button>
                    ))}
                  </motion.div>
                )}
              </motion.div>
            );
          })}
        </AnimatePresence>

        {/* Initial action cards */}
        {showActions && messages.length === 1 && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.3 }}
            className="grid grid-cols-2 gap-2 pl-9"
          >
            {INITIAL_ACTIONS.map((action) => {
              const Icon = action.icon;
              return (
                <button
                  key={action.label}
                  onClick={() => handleSend(action.value)}
                  className="flex flex-col items-start gap-2 px-3 py-3 rounded-xl text-left transition-all hover:scale-[1.02] active:scale-[0.98]"
                  style={{
                    background: '#FFFFFF',
                    border: `1.5px solid ${color}1a`,
                    boxShadow: '0 2px 8px rgba(0,0,0,0.03)',
                  }}
                >
                  <div className="w-7 h-7 rounded-lg flex items-center justify-center"
                    style={{ background: `${color}14` }}>
                    <Icon size={14} style={{ color }} />
                  </div>
                  <span className="text-[11px] font-semibold text-gray-700 leading-tight">{action.label}</span>
                </button>
              );
            })}
          </motion.div>
        )}

        {loading && (
          <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="flex justify-start gap-2">
            <div className="w-7 h-7 rounded-lg flex-shrink-0 flex items-center justify-center mt-0.5"
              style={{ background: `${color}14`, border: `1px solid ${color}14` }}>
              <div className="w-2 h-2 rounded-full" style={{ background: color }} />
            </div>
            <div className="px-4 py-3 rounded-2xl rounded-bl-md"
              style={{ background: '#fff', border: '1px solid rgba(0,0,0,0.05)', boxShadow: '0 1px 4px rgba(0,0,0,0.03)' }}>
              <TypingIndicator color={color} />
            </div>
          </motion.div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="px-4 py-3 border-t flex-shrink-0" style={{ borderColor: 'rgba(193,18,47,0.06)', background: '#FFFFFF' }}>
        <div className="flex gap-2 items-end">
          <div className="flex-1 min-w-0">
            <input
              ref={inputRef}
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && !loading && handleSend()}
              placeholder="What do you need?"
              className="w-full px-4 py-2.5 rounded-xl text-[13px] font-medium outline-none placeholder:text-gray-400 transition-all"
              style={{
                background: '#F9F5F4',
                border: '1px solid rgba(193,18,47,0.08)',
              }}
              onFocus={e => {
                e.currentTarget.style.background = '#FFFFFF';
                e.currentTarget.style.boxShadow = '0 0 0 2px rgba(193,18,47,0.1)';
              }}
              onBlur={e => {
                e.currentTarget.style.background = '#F9F5F4';
                e.currentTarget.style.boxShadow = 'none';
              }}
              disabled={loading}
            />
          </div>
          <motion.button
            onClick={() => handleSend()}
            disabled={loading || !input.trim()}
            whileTap={{ scale: 0.92 }}
            className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-all duration-200 disabled:opacity-30 disabled:cursor-not-allowed"
            style={{
              background: input.trim() && !loading ? `linear-gradient(135deg, ${color}, ${color}cc)` : `${color}0f`,
              boxShadow: input.trim() && !loading ? `0 3px 12px ${color}4d` : 'none',
              color: input.trim() && !loading ? '#fff' : `${color}99`,
            }}
          >
            {loading ? <Loader2 size={16} className="animate-spin" /> : <Send size={15} />}
          </motion.button>
        </div>
      </div>
    </div>
  );
}
