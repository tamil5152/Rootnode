// ─────────────────────────────────────────────────────────────
// Everything about YOUR business lives here.
// ─────────────────────────────────────────────────────────────

// WhatsApp number used by every WhatsApp button on the site.
// Country code + number, digits only (91 = India).
export const WHATSAPP_NUMBER = "919384515257";

const WHATSAPP_MESSAGE = "Hi Rootnode, I would like to discuss a project";
export const whatsappLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;
// Readable form for display, e.g. "+91 93845 15257"
export const whatsappDisplay = `+${WHATSAPP_NUMBER.slice(0, 2)} ${WHATSAPP_NUMBER.slice(2, 7)} ${WHATSAPP_NUMBER.slice(7)}`;

export const site = {
  name: "Rootnode",            // ← your company name
  // Public address of the site. Used for Google (sitemap, canonical links,
  // link previews). Change it when you move to your own domain.
  url: "https://rootnodesolutions.vercel.app",
  // Google Search Console "HTML tag" verification code: paste only the
  // content="..." value here, e.g. "abc123XYZ". Leave empty if not using it.
  googleSiteVerification: "d8IVP10FM0wUyerkfYxTK6UZbDTrspLDDZCaHu6w97Y",
  tagline: "Websites, AI automation and apps for growing businesses.",
  // Short company description shown in the footer.
  about:
    "Rootnode builds websites, web apps, AI automation and mobile apps for businesses. If it works on the web, we can build it, launch it and keep it running for you.",
  email: "rootnodesolutions.care@gmail.com", // ← email shown on the site
  enquiryEmail: "rootnodesolutions.care@gmail.com", // ← where enquiry form messages are sent
  minBudget: 8000,               // ← enquiries below this budget are not accepted
  calendarUrl: "/contact",        // ← e.g. your Calendly link
  currency: "₹",
};
