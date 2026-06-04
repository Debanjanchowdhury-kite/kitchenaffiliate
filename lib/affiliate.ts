export const SITE_CONFIG = {
  name: "DesiKitchen",
  tagline: "India's Most Trusted Kitchen Reviews",
  description: "Honest, in-depth reviews of kitchen appliances for Indian homes. Compare mixer grinders, pressure cookers, air fryers, gas stoves and more.",
  url: "https://www.desikitchen.in",
  amazonTag: "desikitchen-21",
  locale: "en-IN",
  currency: "INR",
  currencySymbol: "₹",
};

export function amazonLink(asin: string): string {
  return `https://www.amazon.in/dp/${asin}?tag=${SITE_CONFIG.amazonTag}`;
}

export function amazonSearch(query: string): string {
  return `https://www.amazon.in/s?k=${encodeURIComponent(query)}&tag=${SITE_CONFIG.amazonTag}`;
}

export function formatPrice(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export const AFFILIATE_DISCLOSURE =
  "This page contains affiliate links. If you buy through our links, we may earn a small commission at no extra cost to you. This helps us maintain honest, independent reviews.";
