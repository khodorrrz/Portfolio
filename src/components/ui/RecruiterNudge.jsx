export default function RecruiterNudge({ onFocusScreen }) {
  return (
    <div className="recruiter-nudge-wrap" aria-hidden="true">
      <div className="recruiter-arrow">
        <svg viewBox="0 0 24 48" role="presentation">
          <path
            d="M12 44 L12 10 M12 10 L6 16 M12 10 L18 16"
            fill="none"
            stroke="#ffd56a"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
      <button
        className="screen-keyboard-activator"
        aria-label="Click on monitor"
        onClick={onFocusScreen}
        type="button"
      >
        Click on monitor
      </button>
    </div>
  );
}
