// "Your Year in Seven Pictures" — free two-page worksheet (approved V4, Dec 2026).
//
// Flow: Substack → WORKSHEET_PAGE (Kit signup, double opt-in) → Kit confirmation email → DOWNLOAD_PAGE → PDF.
// The download page and the PDF are noindex and not linked from the navigation. Every visit to DOWNLOAD_PAGE is a
// page view in Vercel Web Analytics, so Analytics → Pages shows how many readers confirmed and reached the download.
// Replace the PDF in /public/downloads/ in place when the worksheet is revised (keep the file name).

export const WORKSHEET_PAGE = "/resources/your-year-in-seven-pictures/";
export const DOWNLOAD_PAGE = "/resources/your-year-in-seven-pictures/download/";

export const WORKSHEET_PDF = {
  href: "/downloads/SparkLifeLab-Your-Year-in-Seven-Pictures.pdf",
  fileName: "SparkLifeLab-Your-Year-in-Seven-Pictures.pdf",
};

// The dedicated Kit form (UID 4e25af6c1b, Dec 2026). If uid is ever emptied, the page shows a
// non-working preview of the form (same styling) so the layout can be reviewed. Do not publish with it empty.
// In Kit, the form's embed code reads: <script async data-uid="XXXXXXXXXX" src="https://sparklifelab.kit.com/XXXXXXXXXX/index.js">
export const WORKSHEET_KIT_FORM = {
  uid: "4e25af6c1b",
  buttonLabel: "Send me the worksheet",
  firstNameLabel: "First name", // optional Kit first-name field (added 10 Dec 2026), shown above the email field
  emailLabel: "Email address",
  successMessage:
    "Check your inbox for an email from SparkLifeLab. Click the link inside to confirm your email and get the worksheet.",
};
