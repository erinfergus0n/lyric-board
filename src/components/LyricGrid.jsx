import { Children } from "react";

export default function LyricGrid({ children, className = "" }) {
  const count = Children.count(children);
  if (!count) {
    return <div className="px-14 py-5 text-sm text-stone-500 italic">No notes yet.</div>;
  }
  return (
    <div className={`columns-1 sm:columns-2 md:columns-3 lg:columns-3 gap-4 px-14 ${className}`}>
      {children}
    </div>
  );
}
