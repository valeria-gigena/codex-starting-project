type PlaceholderLinesProps = {
  widths: string[];
};

export function PlaceholderLines({ widths }: Readonly<PlaceholderLinesProps>) {
  return (
    <div className="space-y-3">
      {widths.map((width) => (
        <div
          key={width}
          className="h-3 rounded-full bg-[linear-gradient(90deg,rgba(15,151,164,0.18),rgba(189,228,226,0.7))]"
          style={{ width }}
        />
      ))}
    </div>
  );
}
