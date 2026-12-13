// Pocket Money landing: page data (limits: .claude/handoffs/specs/2026-12-11-revamp-c4-pocket-money.design-spec.md;
// copy: .claude/handoffs/copy/2026-12-11-revamp-copy-c.copy-deck.md).
// Every claim here was checked against apps/pocket-money on 2026-12-11; do
// not add a feature the app does not ship.

export const APP_SIGNUP_URL = "https://pocketmoney.bindergrail.com/signup";
export const APP_LOGIN_URL = "https://pocketmoney.bindergrail.com/login";

// 3 items, max 22 chars each. Site-wide promise
// (site-map "Deliberate decisions"): never contradict it.
export const PROMISES = ["Free forever", "No bank linking"];

// Sources (apps/pocket-money): SpendableHero, ComingUp, RecurringForm
// (weekly, monthly, yearly), AppNav (Log button), WalletCard (pocket and
// stashes), WishlistCard (one active grail), AddTransactionForm
// (spend, return, sale), tags.ts (MAX_CUSTOM_TAGS 10), signup (currencies).
export const SPECS = [
  {
    term: "Spendable",
    detail: "Your monthly budget, minus what you spent and what you set aside. Returns add room back.",
  },
  {
    term: "Coming up",
    detail: "Holds and recurring charges for the next 30 days, in date order, so preorders never sneak up.",
  },
  {
    term: "Recurring",
    detail: "Weekly, monthly or yearly charges. Reserve, mark paid or skip each one.",
  },
  {
    term: "Quick log",
    detail: "Add a purchase, return or sale from the middle button. Every entry stays editable.",
  },
  {
    term: "Stashes",
    detail: "Split your cash into pots like a card show fund. Stash spending never touches the monthly budget.",
  },
  {
    term: "Grail fund",
    detail: "Pick one grail from your wishlist, reserve money toward it, and watch the bar fill.",
  },
  {
    term: "Tags",
    detail: "A built-in set plus up to 10 of your own, up to 3 on any entry.",
  },
  {
    term: "Currencies",
    detail: "USD, GBP, EUR, JPY, KRW, CAD or AUD, chosen at signup.",
  },
];

// Order follows the real flow: signup, the setup questions, then the app.
export const STEPS = [
  {
    title: "Create an account",
    body: "Name, email, password and currency. Pocket Money has its own password sign-in.",
  },
  {
    title: "Answer a few questions",
    body: "Your monthly budget, cash on hand, anything that repeats and your grail. Skip any you like.",
  },
  {
    title: "Log as you go",
    body: "Each spend, return or sale is one short form.",
  },
  {
    title: "Glance before you buy",
    body: "The home screen shows what is left and what is due soon.",
  },
];
