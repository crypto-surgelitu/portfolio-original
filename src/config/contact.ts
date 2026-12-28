const contactEmail = process.env.NEXT_PUBLIC_CONTACT_EMAIL || "anthonymuhati52@gmail.com";
const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "254700000000";
const whatsappMessage =
  process.env.NEXT_PUBLIC_WHATSAPP_MESSAGE ||
  "Hi Anthony, I found your portfolio and I'd like to discuss a project.";
const linkedinUrl = process.env.NEXT_PUBLIC_LINKEDIN_URL || "https://linkedin.com/in/anthony-muhati";
const githubUrl = process.env.NEXT_PUBLIC_GITHUB_URL || "https://github.com/anthony-muhati";

const phoneLink = "tel:+254142725444";
const phoneDisplay = "0142 725 444";
const phoneRaw = "+254142725444";

export const contactConfig = {
  email: `mailto:${contactEmail}`,
  emailRaw: contactEmail,
  whatsapp: `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`,
  linkedin: linkedinUrl,
  github: githubUrl,
  phone: phoneLink,
  phoneDisplay,
  phoneRaw,
};

/**
 * TEMPORARY CONTACT NOTICE — the WhatsApp number is currently unavailable.
 * The floating contact button and the footer contact link route to a phone
 * call instead of WhatsApp chat, and schema.org uses the phone number.
 *
 * TO REVERT: delete this export and restore the WhatsApp href and icon in
 * src/components/ui/FloatingWhatsApp.tsx and src/components/layout/Footer.tsx,
 * and set `"telephone": contactConfig.whatsapp` in src/app/layout.tsx.
 */
export const floatingContactNotice = {
  href: phoneLink,
  tooltip: `WhatsApp temporarily down. Tap to call ${phoneDisplay}`,
  ariaLabel: `WhatsApp is temporarily unavailable. Please reach me directly at ${phoneDisplay}.`,
};
