import { FormEvent, useState } from 'react';
import { doc, serverTimestamp, setDoc } from 'firebase/firestore';
import { Check, Loader2 } from 'lucide-react';
import { WEDDING_CONFIG } from '../data/weddingConfig';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';
import {
  AllowedEventId,
  AttendanceStatus,
  generateRsvpDocumentId,
  RSVP_CONSTRAINTS,
  sanitizeRsvpPayload,
  validateRsvpInput,
} from '../lib/validation';
import { GoldenDustParticles } from './AmbientMotion';
import { FloralDivider } from './FloralOrnaments';
import { Reveal } from './MotionPrimitives';

export function RsvpSection({ showPrivateEvents = false }: { showPrivateEvents?: boolean }) {
  const [guestName, setGuestName] = useState('');
  const [contact, setContact] = useState('');
  const [guestsCount, setGuestsCount] = useState(2);
  const [attendance, setAttendance] = useState<AttendanceStatus>('accept');
  const privateSelectableEvents = WEDDING_CONFIG.events.filter((ev) => !ev.completed);
  const [selectedEvents, setSelectedEvents] = useState<AllowedEventId[]>([
    'gaye-holud',
    'ceremony',
    'reception',
  ]);
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submittedRecord, setSubmittedRecord] = useState<{
    guestName: string;
    attendance: AttendanceStatus;
    guestsCount: number;
  } | null>(null);

  const toggleEvent = (id: AllowedEventId) => {
    setSelectedEvents((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitError(null);

    const candidate = {
      guestName,
      contact,
      guestsCount: attendance === 'accept' ? guestsCount : 0,
      attendance,
      events: (attendance === 'accept'
        ? showPrivateEvents
          ? selectedEvents
          : ['ceremony']
        : []) as AllowedEventId[],
      message,
    };

    const validationErrors = validateRsvpInput(candidate);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setSubmitting(true);
    const rsvpId = generateRsvpDocumentId();
    const path = `rsvps/${rsvpId}`;

    try {
      const sanitized = sanitizeRsvpPayload(candidate);
      await setDoc(doc(db, 'rsvps', rsvpId), {
        ...sanitized,
        createdAt: serverTimestamp(),
      });
      setSubmittedRecord({
        guestName: sanitized.guestName,
        attendance: sanitized.attendance,
        guestsCount: sanitized.guestsCount,
      });
    } catch (error) {
      try {
        handleFirestoreError(error, OperationType.CREATE, path);
      } catch {
        setSubmitError(
          'We could not record your response right now. Please check your connection and try again.',
        );
      }
    } finally {
      setSubmitting(false);
    }
  };

  const resetForm = () => {
    setGuestName('');
    setContact('');
    setGuestsCount(2);
    setAttendance('accept');
    setSelectedEvents(['gaye-holud', 'ceremony', 'reception']);
    setMessage('');
    setErrors({});
    setSubmitError(null);
    setSubmittedRecord(null);
  };

  return (
    <section
      id="rsvp"
      aria-labelledby="rsvp-heading"
      className="relative overflow-hidden bg-[#123C32] text-[#FFF9F0] py-24 lg:py-32"
    >
      <GoldenDustParticles className="opacity-55" />
      <div className="relative z-10 max-w-3xl mx-auto px-6 lg:px-10">
        <Reveal className="text-center mb-14">
          <p className="text-xs uppercase tracking-[0.28em] text-[#E5D1A3] mb-4">
            Kindly Respond
          </p>
          <h2
            id="rsvp-heading"
            className="font-serif font-light text-4xl sm:text-5xl text-[#FFF9F0] leading-tight text-gold-glow-soft"
          >
            RSVP
          </h2>
          <p className="mt-4 text-sm sm:text-[15px] text-[#FFF9F0]/80 leading-relaxed max-w-xl mx-auto">
            Please let us know whether you will be joining us by{' '}
            <span className="text-[#E5D1A3] tabular-nums">{WEDDING_CONFIG.date.rsvpDeadline}</span>.
          </p>
          <FloralDivider tone="gold" className="mt-8" />
        </Reveal>

        <Reveal delay={0.12} className="border border-[#D6B879]/45 bg-[#FFF9F0] text-[#24211E] p-8 sm:p-12 lg:p-14">
          {submittedRecord ? (
            <div className="text-center py-8" role="status" aria-live="polite">
              <div className="w-14 h-14 mx-auto mb-6 border border-[#D6B879] bg-[#123C32] text-[#E5D1A3] flex items-center justify-center">
                <Check className="w-6 h-6 stroke-[1.5]" aria-hidden="true" />
              </div>
              <p className="text-xs uppercase tracking-[0.28em] text-[#A6894B] mb-3">
                Response Recorded
              </p>
              <h3 className="font-serif text-4xl text-[#123C32] mb-4">
                Thank you, {submittedRecord.guestName}
              </h3>
              <p className="text-[15px] text-[#24211E]/80 leading-relaxed max-w-md mx-auto">
                {submittedRecord.attendance === 'accept'
                  ? `We are delighted to welcome your party of ${submittedRecord.guestsCount} to celebrate with us in Chattogram.`
                  : 'We are truly sorry you will be unable to attend, and we deeply appreciate your warm wishes.'}
              </p>
              <FloralDivider tone="gold" className="my-8" />
              <button
                type="button"
                onClick={resetForm}
                className="text-xs uppercase tracking-[0.22em] text-[#123C32] border-b border-[#D6B879] pb-1.5 hover:text-[#A6894B] transition-colors cursor-pointer"
              >
                Submit Another Response
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-7">
              {/* Attendance segmented toggle */}
              <fieldset>
                <legend className="block text-xs uppercase tracking-[0.22em] text-[#123C32] mb-3">
                  Will You Attend?
                </legend>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setAttendance('accept')}
                    className={`py-3.5 px-5 text-xs uppercase tracking-[0.2em] border transition-all cursor-pointer ${
                      attendance === 'accept'
                        ? 'bg-[#123C32] text-[#FFF9F0] border-[#123C32]'
                        : 'bg-transparent text-[#24211E] border-[#D6B879]/55 hover:border-[#123C32]'
                    }`}
                  >
                    Joyfully Accept
                  </button>
                  <button
                    type="button"
                    onClick={() => setAttendance('decline')}
                    className={`py-3.5 px-5 text-xs uppercase tracking-[0.2em] border transition-all cursor-pointer ${
                      attendance === 'decline'
                        ? 'bg-[#123C32] text-[#FFF9F0] border-[#123C32]'
                        : 'bg-transparent text-[#24211E] border-[#D6B879]/55 hover:border-[#123C32]'
                    }`}
                  >
                    Regretfully Decline
                  </button>
                </div>
              </fieldset>

              {/* Guest name & Contact */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label
                    htmlFor="rsvp-name"
                    className="block text-xs uppercase tracking-[0.22em] text-[#123C32] mb-2"
                  >
                    Full Name
                  </label>
                  <input
                    id="rsvp-name"
                    type="text"
                    required
                    maxLength={RSVP_CONSTRAINTS.guestName.maxLength}
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                    placeholder="e.g., Sam Barua"
                    className="w-full bg-transparent border-b border-[#D6B879]/75 py-3 text-sm text-[#24211E] placeholder:text-[#24211E]/40 focus:outline-none focus:border-[#123C32] transition-colors"
                  />
                  {errors.guestName && (
                    <p className="mt-1.5 text-xs text-red-700" role="alert">
                      {errors.guestName}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="rsvp-contact"
                    className="block text-xs uppercase tracking-[0.22em] text-[#123C32] mb-2"
                  >
                    Email or Phone Number
                  </label>
                  <input
                    id="rsvp-contact"
                    type="text"
                    required
                    maxLength={RSVP_CONSTRAINTS.contact.maxLength}
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    placeholder="guest@example.com or +880 ..."
                    className="w-full bg-transparent border-b border-[#D6B879]/75 py-3 text-sm text-[#24211E] placeholder:text-[#24211E]/40 focus:outline-none focus:border-[#123C32] transition-colors"
                  />
                  {errors.contact && (
                    <p className="mt-1.5 text-xs text-red-700" role="alert">
                      {errors.contact}
                    </p>
                  )}
                </div>
              </div>

              {attendance === 'accept' && (
                <>
                  <div>
                    {/* Number of attendees */}
                    <label
                      htmlFor="rsvp-guests"
                      className="block text-xs uppercase tracking-[0.22em] text-[#123C32] mb-2"
                    >
                      Number of Attendees
                    </label>
                    <select
                      id="rsvp-guests"
                      value={guestsCount}
                      onChange={(e) => setGuestsCount(Number(e.target.value))}
                      className="w-full sm:w-56 bg-[#FFF9F0] border-b border-[#D6B879]/75 py-3 text-sm text-[#24211E] focus:outline-none focus:border-[#123C32] transition-colors cursor-pointer"
                    >
                      {Array.from({ length: 10 }, (_, i) => i + 1).map((num) => (
                        <option key={num} value={num}>
                          {num} {num === 1 ? 'Guest' : 'Guests'}
                        </option>
                      ))}
                    </select>
                    {errors.guestsCount && (
                      <p className="mt-1.5 text-xs text-red-700" role="alert">
                        {errors.guestsCount}
                      </p>
                    )}
                  </div>

                  {showPrivateEvents && (
                    <fieldset>
                      <legend className="block text-xs uppercase tracking-[0.22em] text-[#123C32] mb-3">
                        Celebrations You Will Attend
                      </legend>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        {privateSelectableEvents.map((ev) => {
                          const checked = selectedEvents.includes(ev.id);
                          return (
                            <label
                              key={ev.id}
                              className={`flex items-center gap-3 px-4 py-3 border text-sm cursor-pointer transition-colors ${
                                checked
                                  ? 'border-[#123C32] bg-[#123C32]/[0.04] text-[#123C32]'
                                  : 'border-[#D6B879]/40 text-[#24211E]/75 hover:border-[#D6B879]'
                              }`}
                            >
                              <input
                                type="checkbox"
                                checked={checked}
                                onChange={() => toggleEvent(ev.id)}
                                className="accent-[#123C32] w-4 h-4 shrink-0"
                              />
                              <span className="truncate">{ev.title}</span>
                            </label>
                          );
                        })}
                      </div>
                    </fieldset>
                  )}
                </>
              )}

              {/* Personal message */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label
                    htmlFor="rsvp-message"
                    className="block text-xs uppercase tracking-[0.22em] text-[#123C32]"
                  >
                    Personal Message
                  </label>
                  <span className="text-[11px] text-[#24211E]/50 tabular-nums">
                    {message.length}/{RSVP_CONSTRAINTS.message.maxLength}
                  </span>
                </div>
                <textarea
                  id="rsvp-message"
                  rows={4}
                  maxLength={RSVP_CONSTRAINTS.message.maxLength}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share your blessings or warm wishes..."
                  className="w-full bg-transparent border border-[#D6B879]/60 p-4 text-sm text-[#24211E] placeholder:text-[#24211E]/40 focus:outline-none focus:border-[#123C32] transition-colors resize-y"
                />
                {errors.message && (
                  <p className="mt-1.5 text-xs text-red-700" role="alert">
                    {errors.message}
                  </p>
                )}
              </div>

              {submitError && (
                <p
                  className="text-sm text-red-800 bg-red-50 border border-red-200 px-4 py-3"
                  role="alert"
                >
                  {submitError}
                </p>
              )}

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full inline-flex items-center justify-center gap-2.5 py-4 px-8 bg-[#123C32] text-[#FFF9F0] text-xs uppercase tracking-[0.24em] hover:bg-[#0B2620] disabled:opacity-60 transition-colors cursor-pointer"
                >
                  {submitting && <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />}
                  {submitting ? 'Submitting RSVP…' : 'Confirm RSVP'}
                </button>
              </div>
            </form>
          )}
        </Reveal>
      </div>
    </section>
  );
}
