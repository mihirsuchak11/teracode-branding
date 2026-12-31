/** The app handles sign-in and workspace selection before opening Billing. */
export const APP_LOGIN = "https://app.teracode.ai/sign-in";
export const APP_BILLING = `${APP_LOGIN}?returnTo=%2Fsettings%2Fbilling`;
export const APP_SANDBOX = "https://app.teracode.ai/sandbox";

export const CONTACT_EMAIL = "contact@teracode.ai";
export const MAIL_CONTACT = `mailto:${CONTACT_EMAIL}`;
export const MAIL_SANDBOX = `${MAIL_CONTACT}?subject=TeraCode%20Sandbox%20access`;
