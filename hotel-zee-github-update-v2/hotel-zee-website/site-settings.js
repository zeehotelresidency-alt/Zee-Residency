/* =====================================================================
   HOTEL ZEE & RESIDENCY — EASY SETTINGS
   Edit this file with Notepad (Windows) or TextEdit (Mac), save it,
   then upload the whole folder again. Keep the quotes "" and commas.
   ===================================================================== */

window.HOTEL_ZEE_SETTINGS = {
  // 1) Booking emails: paste your Formspree form ID between the quotes.
  //    Example: if your form link is https://formspree.io/f/xyzabcd
  //    then write:  formspreeId: "xyzabcd",
  formspreeId: "xqpbaveg",

  // 2) Your website address once it is live (for Google), e.g. "https://zee-residency.pk"
  siteUrl: "https://www.zee-residency.com",

  // 3) Your Google rating, copied from your Google Business Profile.
  //    Leave as null until you copy the real numbers. Example: googleRating: 4.8,
  googleRating: null,
  googleReviewCount: null,
};

/* Weekly and monthly prices (numbers only, no commas). 0 = "On request". */
window.HOTEL_ZEE_RATES = {
  "deluxe-kitchen":    { weekly: 0, monthly: 0 },  // Deluxe Room with Attached Kitchen
  "executive-kitchen": { weekly: 0, monthly: 0 },  // Executive Room with Attached Kitchen
  "apartment-1br":     { weekly: 0, monthly: 0 },  // Separate One Bedroom Furnished Apartment
  "apartment-2br":     { weekly: 0, monthly: 0 },  // Separate Two Bedrooms Furnished Apartment
};
