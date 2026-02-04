export default function Section({ id, children, className = "" }) {
  return (
    <section id={id} className={`relative py-20 md:py-28 ${className}`}>
      <div className="mx-auto w-full max-w-6xl px-5">{children}</div>
    </section>
  );
}
