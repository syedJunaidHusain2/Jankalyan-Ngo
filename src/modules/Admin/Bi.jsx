// Hindi text with a smaller English label under it (or beside it with `inline`).
export default function Bi({ hi, en, inline = false }) {
  return inline ? (
    <span>
      {hi} / {en}
    </span>
  ) : (
    <span className="bi">
      <span className="bi__hi">{hi}</span>
      <span className="bi__en">{en}</span>
    </span>
  );
}
