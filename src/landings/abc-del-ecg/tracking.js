import { trackMetaEventOnce } from "../../utils/tracking";

const trackingKey = "abc-del-ecg";
const attributionKey = `${trackingKey}:attribution`;
const eventIdKey = `${trackingKey}:complete-registration:event-id`;
const leadEventIdKey = `${trackingKey}:lead:event-id`;
const attributionFields = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "utm_term",
  "campaign_id",
  "adset_id",
  "ad_id",
  "placement",
  "fbclid",
  "gclid",
];

export function captureEcgAttribution(search = "") {
  if (typeof window === "undefined") return;
  let attribution = {};
  try {
    attribution = JSON.parse(
      window.sessionStorage.getItem(attributionKey) || "{}",
    );
  } catch {
    attribution = {};
  }
  const params = new URLSearchParams(search);
  attributionFields.forEach((field) => {
    const value = params.get(field);
    if (value) attribution[field] = value;
  });
  attribution.landing_slug = trackingKey;
  try {
    window.sessionStorage.setItem(attributionKey, JSON.stringify(attribution));
  } catch {
    /* Tracking must not block registration. */
  }
}

function getAttribution() {
  try {
    return JSON.parse(window.sessionStorage.getItem(attributionKey) || "{}");
  } catch {
    return {};
  }
}

function getEventId(storageKey) {
  const create = () =>
    typeof crypto?.randomUUID === "function"
      ? crypto.randomUUID()
      : `${Date.now()}-${Math.random().toString(36).slice(2)}`;
  try {
    const stored = window.sessionStorage.getItem(storageKey);
    if (stored) return stored;
    const eventId = create();
    window.sessionStorage.setItem(storageKey, eventId);
    return eventId;
  } catch {
    return create();
  }
}

export function configureEcgMetaPixel() {
  if (typeof window !== "undefined" && typeof window.fbq === "function")
    window.fbq("set", "autoConfig", false, "1022353930324591");
}

export function trackEcgRegistration() {
  const parameters = {
    content_name: "ABC del ECG en urgencias",
    content_category: "Clase gratuita de urgencias",
    status: "completed",
    ...getAttribution(),
  };
  const eventId = getEventId(eventIdKey);
  const tracked = trackMetaEventOnce(
    "CompleteRegistration",
    trackingKey,
    parameters,
    { eventID: eventId },
  );
  if (tracked && typeof window !== "undefined") {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      event: "complete_registration",
      ...parameters,
      event_id: eventId,
    });
  }
  return tracked;
}

export function trackEcgLead() {
  const parameters = {
    content_name: "ABC del ECG en urgencias",
    content_category: "Clase gratuita de urgencias",
    status: "completed",
    ...getAttribution(),
  };
  const eventId = getEventId(leadEventIdKey);
  const tracked = trackMetaEventOnce("Lead", `${trackingKey}:lead`, parameters, {
    eventID: eventId,
  });
  if (tracked && typeof window !== "undefined") {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event: "lead", ...parameters, event_id: eventId });
  }
  return tracked;
}
