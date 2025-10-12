export default function TagRow({ tags = [] }) {
  const slots = [tags[0], tags[1], tags[2]]
  
    return (
      <div className="grid grid-cols gap-2 mt-2">
        {slots.map((t, i) => (
          <span 
            key={i} 
            className={`h-7 px-2 rounded-full text-xs inline-flex items-center justify-center
                  ${t ? "bg-black/10 text-black/80"
                    : "border border-dashed border-black/20 text-transparent"}`}
          >
            {t || "."}
          </span>
        ))}
      </div>
    );
  }