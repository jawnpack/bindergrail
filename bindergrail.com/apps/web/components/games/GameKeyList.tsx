export type GameKey = { key: string; action: string };

// Keyboard shortcuts as a definition list: the key in a hairline <kbd>, the
// action beside it. Server component.
export default function GameKeyList({ keys, labelId }: { keys: GameKey[]; labelId: string }) {
  return (
    <dl aria-labelledby={labelId} className="flex flex-col gap-3">
      {keys.map((k) => (
        <div key={k.key} className="grid grid-cols-[4.5rem_minmax(0,1fr)] items-center gap-3">
          <dt>
            <kbd className="inline-flex min-h-7 min-w-11 items-center justify-center rounded-1 border border-line-strong px-2 font-mono text-caps uppercase text-fg">
              {k.key}
            </kbd>
          </dt>
          <dd className="text-meta text-fg-muted">{k.action}</dd>
        </div>
      ))}
    </dl>
  );
}
