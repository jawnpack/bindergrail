import { todayIn } from "./schedule";

/** The browser's time zone. Call from client code only. */
export const localTimeZone = () =>
  Intl.DateTimeFormat().resolvedOptions().timeZone;

/** Today on the user's device, not in UTC. */
export const localToday = () => todayIn(localTimeZone());
