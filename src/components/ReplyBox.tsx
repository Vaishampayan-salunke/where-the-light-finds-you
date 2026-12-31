import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Copy, Check, MessageCircle, Send, Trash2 } from 'lucide-react';
import { SCENE_COPY } from '../content/letter';

export interface NoteEntry {
  id: string;
  sender: 'Bhumii' | 'Vaish';
  text: string;
  createdAt: string;
}

const STORAGE_KEY = 'wtlfy_shared_notes_v1';

const STARTER_NOTES: NoteEntry[] = [
  {
    id: 'starter-vaish-1',
    sender: 'Vaish',
    text: SCENE_COPY.notes.starterMessage,
    createdAt: '2027-01-01T00:00:00.000Z',
  },
];

// Optional Supabase REST sync if env vars are configured in Vercel later
const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;
const hasCloudSync = Boolean(SUPABASE_URL && SUPABASE_ANON_KEY);

function formatNoteTime(iso: string): string {
  try {
    const d = new Date(iso);
    return d.toLocaleString(undefined, {
      month: 'short',
      day: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
    });
  } catch {
    return '';
  }
}

async function fetchCloudNotes(): Promise<NoteEntry[] | null> {
  if (!hasCloudSync) return null;
  try {
    const res = await fetch(
      `${SUPABASE_URL}/rest/v1/letter_notes?select=id,sender,text,created_at&order=created_at.asc`,
      {
        headers: {
          apikey: SUPABASE_ANON_KEY!,
          Authorization: `Bearer ${SUPABASE_ANON_KEY!}`,
        },
      }
    );
    if (!res.ok) return null;
    const rows = (await res.json()) as Array<{
      id: string;
      sender: 'Bhumii' | 'Vaish';
      text: string;
      created_at: string;
    }>;
    return rows.map((r) => ({
      id: r.id,
      sender: r.sender === 'Vaish' ? 'Vaish' : 'Bhumii',
      text: r.text,
      createdAt: r.created_at,
    }));
  } catch {
    return null;
  }
}

async function postCloudNote(note: NoteEntry): Promise<boolean> {
  if (!hasCloudSync) return false;
  try {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/letter_notes`, {
      method: 'POST',
      headers: {
        apikey: SUPABASE_ANON_KEY!,
        Authorization: `Bearer ${SUPABASE_ANON_KEY!}`,
        'Content-Type': 'application/json',
        Prefer: 'return=minimal',
      },
      body: JSON.stringify({
        id: note.id,
        sender: note.sender,
        text: note.text,
        created_at: note.createdAt,
      }),
    });
    return res.ok;
  } catch {
    return false;
  }
}

async function deleteCloudNote(id: string): Promise<void> {
  if (!hasCloudSync) return;
  try {
    await fetch(`${SUPABASE_URL}/rest/v1/letter_notes?id=eq.${encodeURIComponent(id)}`, {
      method: 'DELETE',
      headers: {
        apikey: SUPABASE_ANON_KEY!,
        Authorization: `Bearer ${SUPABASE_ANON_KEY!}`,
      },
    });
  } catch {
    // ignore offline error
  }
}

/**
 * Cozy two-way vintage note box ("Little Notes Between Us").
 * Works immediately out of the box with localStorage + one-tap Copy / WhatsApp share,
 * and automatically upgrades to live cross-device sync if Supabase env vars are added.
 */
export function ReplyBox({ reducedMotion = false }: { reducedMotion?: boolean }) {
  const [notes, setNotes] = useState<NoteEntry[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as NoteEntry[];
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // fall through
    }
    return STARTER_NOTES;
  });
  const [sender, setSender] = useState<'Bhumii' | 'Vaish'>('Bhumii');
  const [draft, setDraft] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [cloudActive, setCloudActive] = useState(false);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const listEndRef = useRef<HTMLDivElement | null>(null);

  // Save locally whenever notes change
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
    } catch {
      // ignore storage errors
    }
  }, [notes]);

  // Load shared cloud notes if Supabase credentials are provided
  useEffect(() => {
    if (!hasCloudSync) return;
    let cancelled = false;
    fetchCloudNotes().then((remote) => {
      if (cancelled || !remote) return;
      setCloudActive(true);
      if (remote.length > 0) {
        setNotes(remote);
      }
    });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!statusMsg) return;
    const t = window.setTimeout(() => setStatusMsg(null), 2600);
    return () => window.clearTimeout(t);
  }, [statusMsg]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    const text = draft.trim();
    if (!text) return;

    const entry: NoteEntry = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      sender,
      text,
      createdAt: new Date().toISOString(),
    };

    setNotes((prev) => [...prev, entry]);
    setDraft('');
    setStatusMsg(cloudActive ? 'Saved & synced ✨' : 'Note left on the page ✨');

    if (hasCloudSync) {
      const ok = await postCloudNote(entry);
      if (ok) setCloudActive(true);
    }

    window.setTimeout(() => {
      listEndRef.current?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'nearest' });
    }, 80);
  };

  const handleDelete = async (id: string) => {
    if (id.startsWith('starter-')) return;
    setNotes((prev) => prev.filter((n) => n.id !== id));
    if (hasCloudSync) {
      await deleteCloudNote(id);
    }
  };

  const handleCopy = async (note: NoteEntry) => {
    const payload = `${note.sender}: "${note.text}"`;
    try {
      await navigator.clipboard.writeText(payload);
      setCopiedId(note.id);
      window.setTimeout(() => setCopiedId(null), 1800);
    } catch {
      setStatusMsg('Could not copy automatically.');
    }
  };

  const latestBhumiiNote = [...notes].reverse().find((n) => n.sender === 'Bhumii');
  const shareUrl = latestBhumiiNote
    ? `https://wa.me/?text=${encodeURIComponent(
        `Reply to "Where the Light Finds You":\n"${latestBhumiiNote.text}"`
      )}`
    : null;

  return (
    <motion.section
      id="little-notes"
      className="no-print"
      aria-label="Little notes reply box between Bhumii and Vaish"
      initial={reducedMotion ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      style={{
        width: '100%',
        maxWidth: '660px',
        margin: 'clamp(2.2rem, 5vw, 3.2rem) auto 0',
      }}
    >
      <div
        className="parchment-sheet parchment-note-pad"
        style={{
          padding: 'clamp(1.35rem, 4vw, 2.2rem)',
          position: 'relative',
        }}
      >
        <div style={{ position: 'relative', zIndex: 3 }}>
          {/* Header */}
          <div style={{ textAlign: 'center', marginBottom: '1.15rem' }}>
            <h2
              style={{
                margin: 0,
                fontFamily: 'var(--font-calligraphy)',
                fontWeight: 400,
                fontSize: 'clamp(2rem, 5.5vw, 2.55rem)',
                color: 'var(--sepia-ink)',
                lineHeight: 1.15,
              }}
            >
              {SCENE_COPY.notes.title}
            </h2>
            <p
              style={{
                margin: '0.25rem 0 0',
                fontFamily: 'var(--font-serif)',
                fontStyle: 'italic',
                fontSize: '0.98rem',
                color: 'var(--sepia-soft)',
              }}
            >
              {SCENE_COPY.notes.subtitle}
            </p>
          </div>

          {/* Correspondence thread */}
          <div
            role="log"
            aria-live="polite"
            className="notes-scroll"
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '0.85rem',
              maxHeight: '460px',
              overflowY: 'auto',
              padding: '0.55rem 0.45rem 0.75rem',
              marginBottom: '1rem',
            }}
          >
            <AnimatePresence initial={false}>
              {notes.map((note) => {
                const isVaish = note.sender === 'Vaish';
                return (
                  <motion.div
                    key={note.id}
                    initial={reducedMotion ? false : { opacity: 0, y: 10, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.28 }}
                    style={{
                      alignSelf: isVaish ? 'flex-start' : 'flex-end',
                      maxWidth: '88%',
                      background: isVaish
                        ? 'rgba(255, 250, 238, 0.85)'
                        : 'rgba(235, 214, 178, 0.72)',
                      border: isVaish
                        ? '1px solid rgba(110, 78, 44, 0.24)'
                        : '1px solid rgba(121, 57, 44, 0.28)',
                      borderRadius: isVaish ? '4px 16px 16px 16px' : '16px 4px 16px 16px',
                      padding: '0.72rem 0.95rem',
                      boxShadow: '0 4px 12px rgba(48, 34, 24, 0.08)',
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: '0.75rem',
                        marginBottom: '0.2rem',
                      }}
                    >
                      <span
                        style={{
                          fontFamily: 'var(--font-serif)',
                          fontWeight: 600,
                          fontSize: '0.82rem',
                          letterSpacing: '0.08em',
                          textTransform: 'uppercase',
                          color: isVaish ? '#63442C' : '#79392C',
                        }}
                      >
                        {note.sender}
                      </span>
                      <span
                        style={{
                          fontFamily: 'var(--font-serif)',
                          fontSize: '0.75rem',
                          color: 'rgba(99, 68, 44, 0.65)',
                        }}
                      >
                        {formatNoteTime(note.createdAt)}
                      </span>
                    </div>

                    <p
                      style={{
                        margin: 0,
                        fontFamily: 'var(--font-hand)',
                        fontSize: '1.22rem',
                        fontWeight: 500,
                        lineHeight: 1.42,
                        color: 'var(--sepia-ink)',
                        whiteSpace: 'pre-wrap',
                        wordBreak: 'break-word',
                      }}
                    >
                      {note.text}
                    </p>

                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'flex-end',
                        gap: '0.45rem',
                        marginTop: '0.35rem',
                      }}
                    >
                      <button
                        type="button"
                        onClick={() => handleCopy(note)}
                        aria-label={`Copy note from ${note.sender}`}
                        title="Copy note"
                        style={tinyIconBtnStyle}
                      >
                        {copiedId === note.id ? <Check size={13} /> : <Copy size={13} />}
                      </button>
                      {!note.id.startsWith('starter-') && (
                        <button
                          type="button"
                          onClick={() => handleDelete(note.id)}
                          aria-label={`Delete note from ${note.sender}`}
                          title="Delete note"
                          style={tinyIconBtnStyle}
                        >
                          <Trash2 size={13} />
                        </button>
                      )}
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
            <div ref={listEndRef} />
          </div>

          {/* Sender switcher so both Bhumii & Vaish can text right inside the box */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.5rem',
              marginBottom: '0.7rem',
              flexWrap: 'wrap',
            }}
          >
            <span
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: '0.88rem',
                fontStyle: 'italic',
                color: 'var(--sepia-soft)',
              }}
            >
              Writing as:
            </span>
            {(['Bhumii', 'Vaish'] as const).map((person) => {
              const active = sender === person;
              return (
                <button
                  key={person}
                  type="button"
                  onClick={() => setSender(person)}
                  aria-pressed={active}
                  style={{
                    padding: '0.32rem 0.9rem',
                    minHeight: '34px',
                    borderRadius: '999px',
                    border: active
                      ? '1.2px solid #79392C'
                      : '1px solid rgba(99, 68, 44, 0.32)',
                    background: active ? '#79392C' : 'rgba(255, 250, 238, 0.68)',
                    color: active ? '#FAF1DE' : 'var(--sepia-ink)',
                    fontFamily: 'var(--font-serif)',
                    fontSize: '0.9rem',
                    letterSpacing: '0.04em',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease',
                  }}
                >
                  {person}
                </button>
              );
            })}
          </div>

          {/* Composer form */}
          <form onSubmit={handleSend} style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
            <label htmlFor="little-note-input" className="sr-only">
              Write a reply note as {sender}
            </label>
            <textarea
              id="little-note-input"
              rows={3}
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  void handleSend(e);
                }
              }}
              placeholder={
                sender === 'Bhumii'
                  ? SCENE_COPY.notes.placeholderBhumii
                  : SCENE_COPY.notes.placeholderVaish
              }
              style={{
                width: '100%',
                resize: 'vertical',
                minHeight: '78px',
                padding: '0.78rem 0.95rem',
                borderRadius: '8px',
                border: '1px solid rgba(99, 68, 44, 0.38)',
                background: 'rgba(255, 251, 240, 0.88)',
                color: 'var(--sepia-ink)',
                fontFamily: 'var(--font-hand)',
                fontSize: '1.22rem',
                lineHeight: 1.42,
                boxShadow: 'inset 0 2px 6px rgba(99, 68, 44, 0.08)',
              }}
            />

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '0.65rem',
                flexWrap: 'wrap',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', flexWrap: 'wrap' }}>
                <button
                  type="submit"
                  disabled={!draft.trim()}
                  className="vintage-btn vintage-btn--primary"
                  style={{
                    opacity: draft.trim() ? 1 : 0.62,
                    cursor: draft.trim() ? 'pointer' : 'not-allowed',
                    padding: '0.58rem 1.25rem',
                    fontSize: '0.96rem',
                  }}
                >
                  <Send size={14} strokeWidth={1.8} aria-hidden="true" />
                  <span>{SCENE_COPY.notes.sendLabel}</span>
                </button>

                {shareUrl && (
                  <a
                    href={shareUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="vintage-btn vintage-btn--parchment"
                    style={{
                      textDecoration: 'none',
                      padding: '0.56rem 1.1rem',
                      fontSize: '0.92rem',
                    }}
                  >
                    <MessageCircle size={14} strokeWidth={1.8} aria-hidden="true" />
                    <span>Send on WhatsApp</span>
                  </a>
                )}
              </div>

              <span
                role="status"
                aria-live="polite"
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontStyle: 'italic',
                  fontSize: '0.84rem',
                  color: 'rgba(99, 68, 44, 0.78)',
                }}
              >
                {statusMsg ??
                  (cloudActive
                    ? 'Live shared notes connected'
                    : 'Saved on this device · tap WhatsApp to share')}
              </span>
            </div>
          </form>
        </div>
      </div>
    </motion.section>
  );
}

const tinyIconBtnStyle: React.CSSProperties = {
  background: 'transparent',
  border: 'none',
  padding: '3px',
  color: 'rgba(99, 68, 44, 0.58)',
  cursor: 'pointer',
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  borderRadius: '4px',
};
