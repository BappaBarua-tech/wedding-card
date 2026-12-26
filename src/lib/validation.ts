// Validation constants mirrored verbatim from firebase-blueprint.json & firestore.rules
export const RSVP_CONSTRAINTS = {
  guestName: { minLength: 2, maxLength: 120 },
  contact: { minLength: 5, maxLength: 120 },
  message: { maxLength: 1000 },
  guestsCount: { minAccept: 1, maxAccept: 10, declineValue: 0 },
  allowedEvents: ['engagement', 'gaye-holud', 'ceremony', 'reception'] as const,
  idPattern: /^[a-zA-Z0-9_-]{1,128}$/,
} as const;

export type AllowedEventId = (typeof RSVP_CONSTRAINTS.allowedEvents)[number];
export type AttendanceStatus = 'accept' | 'decline';

export interface RsvpInput {
  guestName: string;
  contact: string;
  guestsCount: number;
  attendance: AttendanceStatus;
  events: AllowedEventId[];
  message: string;
}

export function validateRsvpInput(input: RsvpInput): Record<string, string> {
  const errors: Record<string, string> = {};
  const trimmedName = input.guestName.trim();
  const trimmedContact = input.contact.trim();
  const trimmedMessage = input.message.trim();

  if (
    trimmedName.length < RSVP_CONSTRAINTS.guestName.minLength ||
    trimmedName.length > RSVP_CONSTRAINTS.guestName.maxLength
  ) {
    errors.guestName = `Please enter your name (${RSVP_CONSTRAINTS.guestName.minLength}–${RSVP_CONSTRAINTS.guestName.maxLength} characters).`;
  }

  if (
    trimmedContact.length < RSVP_CONSTRAINTS.contact.minLength ||
    trimmedContact.length > RSVP_CONSTRAINTS.contact.maxLength
  ) {
    errors.contact = 'Please provide a valid email address or phone number.';
  } else {
    const looksLikeEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedContact);
    const looksLikePhone = /^[+\d\s\-().]{7,25}$/.test(trimmedContact);
    if (!looksLikeEmail && !looksLikePhone) {
      errors.contact = 'Please enter a valid email address or phone number.';
    }
  }

  if (input.attendance === 'accept') {
    if (
      !Number.isInteger(input.guestsCount) ||
      input.guestsCount < RSVP_CONSTRAINTS.guestsCount.minAccept ||
      input.guestsCount > RSVP_CONSTRAINTS.guestsCount.maxAccept
    ) {
      errors.guestsCount = 'Please select between 1 and 10 guests.';
    }
  }

  if (trimmedMessage.length > RSVP_CONSTRAINTS.message.maxLength) {
    errors.message = `Message must be ${RSVP_CONSTRAINTS.message.maxLength} characters or fewer.`;
  }

  return errors;
}

export function sanitizeRsvpPayload(input: RsvpInput) {
  const sanitizedEvents = input.events.filter((id): id is AllowedEventId =>
    (RSVP_CONSTRAINTS.allowedEvents as readonly string[]).includes(id),
  );
  const dedupedEvents = Array.from(new Set(sanitizedEvents)).slice(
    0,
    RSVP_CONSTRAINTS.allowedEvents.length,
  );

  return {
    guestName: input.guestName.trim().slice(0, RSVP_CONSTRAINTS.guestName.maxLength),
    contact: input.contact.trim().slice(0, RSVP_CONSTRAINTS.contact.maxLength),
    attendance: input.attendance,
    guestsCount:
      input.attendance === 'accept'
        ? Math.min(
            RSVP_CONSTRAINTS.guestsCount.maxAccept,
            Math.max(RSVP_CONSTRAINTS.guestsCount.minAccept, Math.trunc(input.guestsCount)),
          )
        : RSVP_CONSTRAINTS.guestsCount.declineValue,
    events: input.attendance === 'accept' ? dedupedEvents : [],
    message: input.message.trim().slice(0, RSVP_CONSTRAINTS.message.maxLength),
  };
}

export function generateRsvpDocumentId(): string {
  const randomPart =
    typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
      ? crypto.randomUUID().replace(/[^a-zA-Z0-9_-]/g, '')
      : `${Math.random().toString(36).slice(2, 10)}${Math.random().toString(36).slice(2, 10)}`;
  return `rsvp_${Date.now()}_${randomPart}`.slice(0, 64);
}
