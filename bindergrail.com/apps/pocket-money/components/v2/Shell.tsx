import { appFont } from "./fonts";

/** Turns on the revamp's tokens and styles for everything inside. */
export default function Shell({ children }: { children: React.ReactNode }) {
  return (
    <div data-pm="v2" className={appFont.variable}>
      {children}
    </div>
  );
}
