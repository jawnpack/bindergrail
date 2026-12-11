// Pocket Money landing: page data. Placeholder strings, copywriter replaces
// them (slots and limits: .claude/handoffs/specs/2026-12-11-revamp-c4-pocket-money.design-spec.md).
// Every claim here was checked against apps/pocket-money on 2026-12-11; do
// not add a feature the app does not ship.

export const APP_SIGNUP_URL = "https://pocketmoney.bindergrail.com/signup";
export const APP_LOGIN_URL = "https://pocketmoney.bindergrail.com/login";

// {{slot:pm.qualifier}} 3 items, max 22 chars each. Site-wide promise
// (site-map "Deliberate decisions"): never contradict it.
export const PROMISES = ["Free forever", "No bank linking", "No ads"];

// {{slot:pm.spec.term}} max 18 / {{slot:pm.spec.detail}} max 140, 8 rows.
// Sources: BudgetHeader (month nav), wallet.ts (pocket + stashes),
// AddHoldForm (pending holds), AddTransactionForm (spend|return|sale,
// sale destinations), TagPicker (max 3), tags.ts (MAX_CUSTOM_TAGS 10),
// WishlistClient (one active grail), signup (7 currencies).
export const SPECS = [
  {
    term: "Monthly budget",
    detail: "Set a limit for the month and flip back through past months. Go over and the numbers turn red.",
  },
  {
    term: "Wallet stashes",
    detail: "Split your cash into stashes like a TCG fund or a sneaker fund. Stash spending never touches the monthly budget.",
  },
  {
    term: "Holds",
    detail: "Preorders and IOUs sit as pending holds on the right stash, so spoken-for money shows before it leaves.",
  },
  {
    term: "Transactions",
    detail: "Log spends, returns and sales, each with up to 3 tags. Every entry stays editable.",
  },
  {
    term: "Tags",
    detail: "A built-in set plus up to 10 custom tags of your own.",
  },
  {
    term: "Sales",
    detail: "Sale money goes where you choose: your pocket, a stash, or reserved for a wishlist item.",
  },
  {
    term: "Grail fund",
    detail: "Pick one grail from your wishlist, reserve money toward it, and watch the bar fill.",
  },
  {
    term: "Currencies",
    detail: "USD, GBP, EUR, JPY, KRW, CAD or AUD, chosen at sign up.",
  },
];

// {{slot:pm.step.title}} max 24 / {{slot:pm.step.body}} max 110, 4 steps.
// Order follows the real flow: signup steps 1 and 2, then the dashboard.
export const STEPS = [
  {
    title: "Create an account",
    body: "Name, email, password and your currency. Pocket Money signs in with a password.",
  },
  {
    title: "Set the month",
    body: "Enter your monthly hobby budget. You can change it any time.",
  },
  {
    title: "Log as you go",
    body: "Each spend, return or sale is one short form, with up to 3 tags.",
  },
  {
    title: "Plan ahead",
    body: "Add holds for preorders, split cash into stashes, and reserve money for your grail.",
  },
];
