import { isOfferActive } from '../lib/promotions.mjs';

// Covers an older cached build and pages left open across a London midnight.
function active(element, now) {
  return isOfferActive({
    enabled: element.dataset.enabled !== 'false',
    startDate: element.dataset.startDate,
    endDate: element.dataset.endDate,
    autoDisableAfterEndDate: element.dataset.autoDisable === 'true'
  }, now);
}

export function applyPromotionExpiry(now = new Date()) {
  document.querySelectorAll('[data-promotion-card]').forEach(card => {
    card.hidden = !active(card, now);
  });
  document.querySelectorAll('[data-promotions-section]').forEach(section => {
    section.hidden = ![...section.querySelectorAll('[data-promotion-card]')].some(card => !card.hidden);
  });

}

if (document.querySelector('[data-promotion-card]')) {
  applyPromotionExpiry();
  setInterval(() => applyPromotionExpiry(), 60_000);
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) applyPromotionExpiry();
  });
}
