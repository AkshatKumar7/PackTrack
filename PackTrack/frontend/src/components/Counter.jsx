export default function Counter({
  numberOfItemsPacked,
  totalNumberOfItems,
  className,
}) {
  return (
    <p
      className={className}
      style={{ display: "flex", alignItems: "center", gap: "0.5em" }}
    >
      <b>{numberOfItemsPacked}</b> / {totalNumberOfItems} items packed
    </p>
  );
}
