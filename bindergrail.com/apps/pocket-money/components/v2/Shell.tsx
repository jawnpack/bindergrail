import { appFont } from "./fonts";

/** Turns on the revamp's tokens and styles for everything inside. */
export default function Shell({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div data-pm="v2" className={`${appFont.variable} ${className}`}>
      {children}
    </div>
  );
}
