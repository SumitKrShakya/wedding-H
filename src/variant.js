/* ==========================================================================
   Invitation variants, picked by a random code in the link: /?i=<code>

     /?i=gqi6r   → main: all days (9, 12, 13), with RSVP
     /?i=bhdtv   → 13 Dec reception only, no events section
     /?i=pcdub   → all days (9, 12, 13), no RSVP
     /?i=8p28i   → 9 & 13 Dec only, no RSVP
     /?i=b9hu4   → 9 Dec Krishna Sandhya only, no events section

   The plain address (no code) or a wrong code shows the 13 Dec reception
   version, so nobody can see the other days by editing the link.

   EDITABLE: to change a code, edit the key below (5 random letters/digits).
   ========================================================================== */
import { EVENTS, VENUES } from "./config";

// "occasion" is the word used in "invited to the … of Tanishk & Aishwarya".
const RECEPTION_ONLY = { dates: [13], showEvents: false, showRsvp: true, occasion: "Reception" };

export const INVITE_VARIANTS = {
  gqi6r: { dates: [9, 12, 13], showEvents: true, showRsvp: true },
  bhdtv: RECEPTION_ONLY,
  pcdub: { dates: [9, 12, 13], showEvents: true, showRsvp: false },
  "8p28i": { dates: [9, 13], showEvents: true, showRsvp: false },
  b9hu4: { dates: [9], showEvents: false, showRsvp: true, occasion: "Krishna Sandhya" },
};

function readVariant() {
  try {
    const code = (new URLSearchParams(window.location.search).get("i") || "").trim().toLowerCase();
    return INVITE_VARIANTS[code] || RECEPTION_ONLY;
  } catch {
    return RECEPTION_ONLY;
  }
}

export const VARIANT = readVariant();

/** Title-case word for headings, e.g. "Reception" or "Krishna Sandhya" */
export const OCCASION = VARIANT.occasion || "Reception";
/** Lower-case form for sentences, e.g. "the reception of" (proper names keep their case) */
export const OCCASION_TEXT = OCCASION === "Reception" ? "reception" : OCCASION;

/** The date the countdown and scratch card point to (13 Dec unless the link has only 9 Dec) */
export const MAIN_DATE = Math.max(...VARIANT.dates);
export const MAIN_DATE_LABEL = `${MAIN_DATE} December 2026`;
export const COUNTDOWN_TARGET = `2026-12-${String(MAIN_DATE).padStart(2, "0")}T00:00:00+05:30`;

export const DATE_LABEL = `${VARIANT.dates.join(" | ")} December 2026`;

export const hasDate = (d) => VARIANT.dates.includes(d);

export const VARIANT_EVENTS = EVENTS.filter((e) => hasDate(e.date));
export const VARIANT_VENUES = VENUES.filter((v) => hasDate(v.dateNum));
export const SHOW_HOME_CARD = hasDate(12);
