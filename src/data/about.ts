// The app's About screen, copied word for word from AboutContent in the app's InfoContent.kt.
import { DEVELOPER } from "./site";
import { FREE_APP_LIMIT } from "./plans";

export const TAGLINE = "Choose which apps can use the internet. It all happens on your phone.";

export const story = [
  "Smart Firewall switches off the internet for the apps you choose, and leaves everything else alone. Use it to " +
    "keep an app offline, stop it from loading content in the background, or save mobile data.",
  `It is made by ${DEVELOPER}. We built it to work entirely on your phone, with no server, no account ` +
    "and no ads. It does one job, blocking apps from the internet, and tries to do it well.",
];

export const principles = [
  ["On your phone only", "No server and no logs. Blocked traffic is dropped on the device."],
  ["No accounts", "Nothing to sign up for. Google Play remembers your purchase, and sync, if you want it, uses your own Google account."],
  ["No ads, no trackers", "Smart Firewall itself has no ads or tracking. We make money from Pro, never from your data."],
  ["Free stays free", `Block ${FREE_APP_LIMIT} apps for as long as you like, with no time limit.`],
] as const;

export const CREDITS =
  "Built with Jetpack Compose and AndroidX (Apache License 2.0). Set in Geist and Geist Mono by Vercel (SIL Open Font License 1.1).";
