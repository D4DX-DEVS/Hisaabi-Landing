// Every site value comes from .env (VITE_*). vite.config.ts fails the build if one is missing.
const e = import.meta.env;

export const config = {
  upiId: e.VITE_UPI_ID,
  razorpayUrl: e.VITE_RAZORPAY_URL,
  bank: [
    ["Account Name", e.VITE_BANK_ACCOUNT_NAME],
    ["TID", e.VITE_BANK_TID],
    ["Bank", e.VITE_BANK_NAME],
    ["Account number", e.VITE_BANK_ACCOUNT_NUMBER],
    ["IFSC code", e.VITE_BANK_IFSC],
    ["Branch", e.VITE_BANK_BRANCH],
  ] as [string, string][],
  appStoreUrl: e.VITE_APPSTORE_URL,
  playStoreUrl: e.VITE_PLAYSTORE_URL,
  webEditionUrl: e.VITE_WEB_EDITION_URL,
  email: e.VITE_CONTACT_EMAIL,
  phoneDisplay: e.VITE_CONTACT_PHONE_DISPLAY,
  phoneTel: e.VITE_CONTACT_PHONE_TEL,
  addressLines: (e.VITE_ADDRESS as string).split("|"),
  companyUrl: e.VITE_COMPANY_URL,
  privacyUrl: e.VITE_PRIVACY_URL,
  termsUrl: e.VITE_TERMS_URL,
  contactUsUrl: e.VITE_CONTACT_US_URL,
};
