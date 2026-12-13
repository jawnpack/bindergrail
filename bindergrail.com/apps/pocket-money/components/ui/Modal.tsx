"use client";

import { useEffect, useId } from "react";

export default function Modal({
  title,
  onClose,
  children,
}: {
  title: string;
  onClose: () => void;
  children: React.ReactNode;
}) {
  const titleId = useId();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div
      className="pm-overlay"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        className="pm-sheet"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
      >
        <div className="pm-heading" style={{ marginBottom: 16 }}>
          <h2 id={titleId} style={{ fontSize: 15, fontWeight: 500 }}>
            {title}
          </h2>
          <button type="button" className="pm-btn" onClick={onClose}>
            Close
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}
