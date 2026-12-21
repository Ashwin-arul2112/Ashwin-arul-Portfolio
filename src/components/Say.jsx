/** The same thing in everyday words and in developer words. */
export default function Say({ simple, tech }) {
  return (
    <>
      <span className="only-simple">{simple}</span>
      <span className="only-tech">{tech}</span>
    </>
  );
}
