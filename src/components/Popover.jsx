import { useState } from "react";
import SongCard from "./SongCard";

export default function Popover({
  trigger,
  children,
  placement = "top-right", 
  className = "",
  panelClassName = "",
}) {
  const [open, setOpen] = useState(false);

  const pos =
    placement === "top-right"    ? "bottom-full right-0 mb-2" :
    placement === "top-left"     ? "bottom-full left-0 mb-2"  :
    placement === "bottom-right" ? "top-full right-0 mt-2"    :
                                   "top-full left-0 mt-2";

  return (
    <div className={`relative inline-block ${className}`}>
      <div onClick={() => setOpen(v => !v)} className="inline-block cursor-pointer">
        {trigger}
      </div>

      {open && (
        <div className={`absolute ${pos} z-50 w-64 rounded-xl bg-white border border-stone-300 shadow-lg p-3 ${panelClassName}`}>
          {children}
        </div>
      )}
    </div>
  );
}
