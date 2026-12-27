import { attributionToEventProps, getLastAttribution } from "./attribution";

/**
 * Pushes a portfolio event to the GTM dataLayer.
 * GTM forwards these events to GA4 (tag "GA4 - Portfolio events").
 *
 * Events in use:
 * - contact_button_click  (button_name)
 * - cv_download           (cv_language, page_section)
 * - github_click          (link_target, page_section, project_name?)
 * - linkedin_click        (page_section)
 * - social_click          (network, page_section)
 * - email_click / whatsapp_click / phone_click (page_section)
 * - project_view          (project_name, project_category)
 * - demo_click            (project_name)
 * - certificate_click     (certificate_name)
 */
export const trackEvent = (event: string, params: Record<string, unknown> = {}) => {
  try {
    window.dataLayer = window.dataLayer ?? [];
    window.dataLayer.push({
      event,
      ...params,
      ...attributionToEventProps(getLastAttribution()),
    });
  } catch {
    // Tracking must never break the UI.
  }
};
