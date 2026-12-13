import { formatCurrency } from "@/lib/pocket-money/budget";
import type { WishlistItemRow } from "@/lib/pocket-money/queries";

/** A wishlist item as its own card, with full-size buttons. */
export default function WishlistCard({
  item,
  reserved,
  currency,
  isGrail,
  caught,
  busy,
  onFunds,
  onEdit,
  onSetGrail,
  onCaught,
  onRemove,
}: {
  item: WishlistItemRow;
  reserved: number;
  currency: string;
  isGrail?: boolean;
  caught?: boolean;
  busy: boolean;
  onFunds: () => void;
  onEdit: () => void;
  onSetGrail: () => void;
  onCaught: () => void;
  onRemove: () => void;
}) {
  const price = item.target_price;
  const money = (n: number) => formatCurrency(n, currency);
  const percent = price && price > 0 ? Math.min((reserved / price) * 100, 100) : 0;
  const details = [item.note, item.tag].filter(Boolean).join(" · ");

  return (
    <article className="v2-card v2-wish" style={caught ? { opacity: 0.65 } : undefined}>
      {isGrail && <p className="v2-badge">Active grail</p>}
      <h3 className="v2-wish-name">{item.name}</h3>
      {details && <p className="v2-row-meta">{details}</p>}
      {price != null && <p className="v2-wish-price">{money(price)}</p>}
      {!caught && price != null && price > 0 && (
        <>
          <div className="v2-progress" aria-hidden="true">
            <i style={{ width: `${percent}%` }} />
          </div>
          <p className="v2-row-meta">
            {percent >= 100 ? "Fully funded" : `${money(reserved)} reserved`}
          </p>
        </>
      )}
      {item.url && (
        <a className="v2-link" href={item.url} target="_blank" rel="noopener noreferrer">
          View listing ↗
        </a>
      )}
      {!caught && (
        <>
          <div className="v2-grid2">
            <button type="button" className="pm-btn pm-btn-primary" disabled={busy} onClick={onFunds}>
              {reserved > 0 ? "Adjust funds" : "Reserve funds"}
            </button>
            <button
              type="button"
              className="pm-btn"
              disabled={busy}
              onClick={() => {
                const held = reserved > 0 ? ` The ${money(reserved)} reserved for it counts as spent.` : "";
                if (window.confirm(`Mark ${item.name} as got?${held}`)) onCaught();
              }}
            >
              Got it
            </button>
          </div>
          <div className="v2-minor">
            <button type="button" className="v2-link" disabled={busy} onClick={onEdit}>
              Edit
            </button>
            {!isGrail && (
              <button type="button" className="v2-link" disabled={busy} onClick={onSetGrail}>
                Set as grail
              </button>
            )}
            <button
              type="button"
              className="v2-link"
              style={{ color: "var(--status-error)" }}
              disabled={busy}
              onClick={() => {
                if (window.confirm(`Remove ${item.name} from your wishlist?`)) onRemove();
              }}
            >
              Remove
            </button>
          </div>
        </>
      )}
    </article>
  );
}
