import { useEffect, useState } from 'react';
import { onAuthStateChanged, signInWithPopup, signOut, User } from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getDocs,
  limit,
  orderBy,
  query,
  Timestamp,
} from 'firebase/firestore';
import { Check, Copy, Loader2, LogOut, Trash2, X } from 'lucide-react';
import { WEDDING_CONFIG } from '../data/weddingConfig';
import { auth, db, googleProvider, handleFirestoreError, OperationType } from '../lib/firebase';

interface RsvpRecord {
  id: string;
  guestName: string;
  contact: string;
  guestsCount: number;
  attendance: 'accept' | 'decline';
  events: string[];
  message: string;
  createdAt?: Timestamp | null;
}

export function HostGuestListModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [user, setUser] = useState<User | null>(auth.currentUser);
  const [authReady, setAuthReady] = useState(false);
  const [records, setRecords] = useState<RsvpRecord[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [filter, setFilter] = useState<'all' | 'accept' | 'decline'>('all');
  const [linkCopied, setLinkCopied] = useState(false);

  const privateFamilyUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}${window.location.pathname}?invite=family`
      : '?invite=family';

  const handleCopyPrivateLink = async () => {
    try {
      await navigator.clipboard.writeText(privateFamilyUrl);
      setLinkCopied(true);
      window.setTimeout(() => setLinkCopied(false), 2500);
    } catch {
      setError('Could not copy automatically. Please select and copy the link manually.');
    }
  };

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setAuthReady(true);
    });
    return unsubscribe;
  }, []);

  useEffect(() => {
    if (!open || !authReady || !user) return;
    let active = true;

    const loadRsvps = async () => {
      setLoading(true);
      setError(null);
      try {
        const q = query(collection(db, 'rsvps'), orderBy('createdAt', 'desc'), limit(100));
        const snapshot = await getDocs(q);
        if (!active) return;
        const rows: RsvpRecord[] = snapshot.docs.map((d) => {
          const data = d.data();
          return {
            id: d.id,
            guestName: String(data.guestName ?? ''),
            contact: String(data.contact ?? ''),
            guestsCount: Number(data.guestsCount ?? 0),
            attendance: data.attendance === 'decline' ? 'decline' : 'accept',
            events: Array.isArray(data.events) ? data.events.map(String) : [],
            message: String(data.message ?? ''),
            createdAt: data.createdAt instanceof Timestamp ? data.createdAt : null,
          };
        });
        setRecords(rows);
      } catch (err) {
        if (!active) return;
        try {
          handleFirestoreError(err, OperationType.LIST, 'rsvps');
        } catch {
          setError(
            'Access restricted to the verified wedding host account. Please sign in with the host email.',
          );
        }
      } finally {
        if (active) setLoading(false);
      }
    };

    void loadRsvps();
    return () => {
      active = false;
    };
  }, [open, authReady, user]);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.dispatchEvent(new CustomEvent('wedding:modal-state', { detail: { open: true } }));
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.dispatchEvent(new CustomEvent('wedding:modal-state', { detail: { open: false } }));
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  const handleSignIn = async () => {
    setError(null);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch {
      setError('Sign-in was canceled or blocked. Please try again.');
    }
  };

  const handleDelete = async (id: string) => {
    setError(null);
    try {
      await deleteDoc(doc(db, 'rsvps', id));
      setRecords((prev) => prev.filter((item) => item.id !== id));
    } catch (err) {
      try {
        handleFirestoreError(err, OperationType.DELETE, `rsvps/${id}`);
      } catch {
        setError('Unable to delete this RSVP entry.');
      }
    }
  };

  const filtered = records.filter((item) =>
    filter === 'all' ? true : item.attendance === filter,
  );
  const totalGuestsAttending = records
    .filter((r) => r.attendance === 'accept')
    .reduce((sum, r) => sum + r.guestsCount, 0);
  const declinedCount = records.filter((r) => r.attendance === 'decline').length;

  return (
    <div
      className="fixed inset-0 z-50 bg-[#0B2620]/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 no-print"
      role="dialog"
      aria-modal="true"
      aria-label="Host RSVP Guest List"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl max-h-[86vh] bg-[#FFF9F0] text-[#24211E] border border-[#D6B879]/65 flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 sm:px-8 py-5 border-b border-[#D6B879]/35 bg-[#123C32] text-[#FFF9F0]">
          <div>
            <p className="text-[11px] uppercase tracking-[0.26em] text-[#E5D1A3]">
              Host Console
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl">RSVP Guest List</h2>
          </div>
          <div className="flex items-center gap-3">
            {user && (
              <button
                type="button"
                onClick={() => void signOut(auth)}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs uppercase tracking-[0.16em] border border-[#D6B879]/40 text-[#E5D1A3] hover:bg-[#D6B879] hover:text-[#123C32] transition-colors cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
                Sign Out
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close guest list"
              className="inline-flex items-center justify-center w-10 h-10 border border-[#D6B879]/40 hover:bg-[#D6B879] hover:text-[#123C32] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div
          data-lenis-prevent
          data-lenis-prevent-wheel
          data-lenis-prevent-touch
          className="flex-1 min-h-0 overflow-y-auto overscroll-contain p-6 sm:p-8"
        >
          {!user ? (
            <div className="text-center py-12 max-w-md mx-auto">
              <p className="font-serif text-2xl text-[#123C32] mb-3">
                Private Host Access
              </p>
              <p className="text-sm text-[#24211E]/75 leading-relaxed mb-7">
                Guest contact details and messages are private. Sign in with the host Google account ({WEDDING_CONFIG.families.hostAdminEmail}) to review RSVPs.
              </p>
              <button
                type="button"
                onClick={() => void handleSignIn()}
                className="px-7 py-3.5 bg-[#123C32] text-[#FFF9F0] text-xs uppercase tracking-[0.22em] hover:bg-[#0B2620] transition-colors cursor-pointer"
              >
                Sign In with Google
              </button>
              {error && <p className="mt-4 text-xs text-red-700">{error}</p>}
            </div>
          ) : (
            <div>
              {error && (
                <p className="mb-6 text-sm text-red-800 bg-red-50 border border-red-200 px-4 py-3">
                  {error}
                </p>
              )}

              {/* Compact summary strip */}
              <div className="grid grid-cols-3 gap-4 mb-7 border-b border-[#D6B879]/35 pb-6">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.2em] text-[#A6894B]">
                    Responses
                  </p>
                  <p className="font-serif text-3xl text-[#123C32] tabular-nums mt-1">
                    {records.length}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-[0.2em] text-[#A6894B]">
                    Guests Attending
                  </p>
                  <p className="font-serif text-3xl text-[#123C32] tabular-nums mt-1">
                    {totalGuestsAttending}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-[0.2em] text-[#A6894B]">
                    Declined
                  </p>
                  <p className="font-serif text-3xl text-[#123C32] tabular-nums mt-1">
                    {declinedCount}
                  </p>
                </div>
              </div>

              {/* Private family invitation link helper */}
              <div className="mb-7 p-4 sm:p-5 bg-[#E9DDCA]/45 border border-[#D6B879]/55 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="min-w-0">
                  <p className="text-[11px] uppercase tracking-[0.22em] text-[#A6894B]">
                    Private Family Invite Link
                  </p>
                  <p className="text-xs text-[#24211E]/75 mt-1">
                    Share this link only with guests invited to Gaye Holud &amp; Reception. Regular visitors only see Engagement &amp; Wedding Ceremony.
                  </p>
                  <p className="mt-2 text-xs text-[#123C32] font-mono break-all select-all">
                    {privateFamilyUrl}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => void handleCopyPrivateLink()}
                  className="shrink-0 inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#123C32] text-[#FFF9F0] text-xs uppercase tracking-[0.18em] hover:bg-[#0B2620] transition-colors cursor-pointer whitespace-nowrap"
                >
                  {linkCopied ? (
                    <>
                      <Check className="w-3.5 h-3.5" aria-hidden="true" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      Copy Link
                    </>
                  )}
                </button>
              </div>

              {/* Filter controls */}
              <div className="flex items-center gap-2 mb-6">
                {(['all', 'accept', 'decline'] as const).map((status) => (
                  <button
                    key={status}
                    type="button"
                    onClick={() => setFilter(status)}
                    className={`px-4 py-2 text-xs uppercase tracking-[0.18em] border transition-colors cursor-pointer ${
                      filter === status
                        ? 'bg-[#123C32] text-[#FFF9F0] border-[#123C32]'
                        : 'border-[#D6B879]/45 text-[#24211E]/75 hover:border-[#123C32]'
                    }`}
                  >
                    {status === 'all' ? 'All' : status === 'accept' ? 'Attending' : 'Declined'}
                  </button>
                ))}
              </div>

              {loading ? (
                <div className="flex items-center justify-center py-12 text-[#123C32]">
                  <Loader2 className="w-6 h-6 animate-spin mr-3" />
                  <span className="text-sm">Loading guest list…</span>
                </div>
              ) : filtered.length === 0 ? (
                <p className="text-sm text-[#24211E]/65 py-10 text-center">
                  No RSVP responses found for this filter yet.
                </p>
              ) : (
                <div className="divide-y divide-[#D6B879]/30">
                  {filtered.map((item) => (
                    <div
                      key={item.id}
                      className="py-5 flex flex-col sm:flex-row sm:items-start justify-between gap-4"
                    >
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                          <h3 className="font-serif text-2xl text-[#123C32]">
                            {item.guestName}
                          </h3>
                          <span className="text-xs uppercase tracking-[0.18em] text-[#A6894B]">
                            {item.attendance === 'accept'
                              ? `Accept · ${item.guestsCount} ${
                                  item.guestsCount === 1 ? 'Guest' : 'Guests'
                                }`
                              : 'Decline'}
                          </span>
                        </div>
                        <p className="text-xs text-[#24211E]/70 mt-1">{item.contact}</p>
                        {item.events.length > 0 && (
                          <p className="text-xs text-[#123C32]/80 mt-2">
                            Events: {item.events.join(' · ')}
                          </p>
                        )}
                        {item.message && (
                          <p className="mt-2 font-serif italic text-base text-[#24211E]/85">
                            &ldquo;{item.message}&rdquo;
                          </p>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => void handleDelete(item.id)}
                        aria-label={`Delete RSVP for ${item.guestName}`}
                        className="self-start inline-flex items-center gap-1.5 px-3 py-2 text-xs text-red-700 border border-red-200 hover:bg-red-50 transition-colors cursor-pointer shrink-0"
                      >
                        <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                        Remove
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
