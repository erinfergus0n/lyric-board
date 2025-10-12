export default function DeleteButton({ onClick, className = "", title = "Delete" }) {

    return (
        <button
            type="button"
            onClick={onClick}
            aria-label={title}
            title={title}
            className={`rounded-full border text-2xl border-stone-400
                flex items-center justify-center leading-none hover:bg-red-300 ${className}`}
        >
            <svg 
                viewBox="0 0 24 24" 
                className="w-4 h-4 stroke-stone-400" 
                strokeWidth="2"
                fill="none"
                stroke="currentColor"
            >
                <path d="M6 6L18 18" />
                <path d="M18 6L6 18" />
            </svg>
        </button>
    );
}