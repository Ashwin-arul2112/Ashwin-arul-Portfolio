/** A bordered box with its name on the top edge. */
export default function Window({ title, className = "", children, ...rest }) {
  return (
    <div className={`window ${className}`} {...rest}>
      <span className="window-title" aria-hidden="true">
        {title}
      </span>
      {children}
    </div>
  );
}
