// Free, Pro and the Pro trial, copied from the app's Entitlement.kt (PRO_TRIAL_DAYS, ProFeature, Plan.features, comingSoonToPro).
// That file is the one source: change it there first, then here.
export const FREE_APP_LIMIT = 3;
export const PRO_TRIAL_DAYS = 7;
export const TRIAL_NOTE = `Every Pro feature is free for your first ${PRO_TRIAL_DAYS} days. No payment details needed.`;

export const proFeatures = [
  { row: "Apps you can block", free: String(FREE_APP_LIMIT), pro: "No limit" },
  { row: "PIN lock", free: false, pro: true },
  { row: "Sync across phones", free: false, pro: true },
  { row: "Network rules", free: false, pro: true },
  { row: "Quick Settings tile", free: false, pro: true },
  { row: "No ads, no time limit, no account", free: true, pro: true },
] as const;

export const comingSoonToPro = [
  { name: "Protection schedule", text: "Turn Firewall protection on and off by itself at set times, such as 22:00 to 07:00 on weekdays." },
  { name: "App schedule", text: "Block an app only at set times, such as a social app during work hours." },
  { name: "Blocked connection log", text: "See when blocked apps tried to go online. Kept only on your phone." },
];

export const PRICING_NOTE =
  "Pro is monthly, yearly or a one-time lifetime purchase. You see the price in your own currency in the app, and you pay through Google Play.";
