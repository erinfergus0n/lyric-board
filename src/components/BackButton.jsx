import { useNavigate } from "react-router-dom";

export default function BackButton({ className = "", children }) {
    const navigate = useNavigate();
    const goBack = () => {
        if (window.history.length > 1) navigate(-1);
        else navigate("/");
    };
    return (
      <button
        type="button"
        onClick={goBack}
        aria-label="Go back"
        className={`inline-flex items-center gap-2 underline text-sm focus-outline-none focus:ring-black/20 ${className}`}
      >
      <svg viewBox="0 0 24 24" className="w-4 h-4" aria-hidden="true">
        <path d="M14 18l-6-6 6-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
       </svg>
        {children ?? "Back"}
      </button>
    );
}