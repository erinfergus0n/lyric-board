export default function PlusButton({ onClick, className = "" }) {
    return (
        <button
            type="button"
            onClick={onClick}
            className={`rounded-full bg-yellow-100 border text-2xl border-stone-400
                flex items-center justify-center leading-none hover:bg-yellow-300 ${className}`}
        >
            <svg 
                viewBox="0 0 24 24" 
                className="w-4 h-4 stroke-stone-400" 
                strokeWidth="2"
            >
                <path d="M12 5v14M5 12h14" />
            </svg>
        </button>
    );
}