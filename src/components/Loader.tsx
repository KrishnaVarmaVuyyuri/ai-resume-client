

export default function Loader() {
 
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex flex-col items-center justify-center gap-4 p-6"
    >
      {/* Inline styles for small keyframe animations */}
      <style>{`
        @keyframes dotBounce {
          0%, 80%, 100% { transform: translateY(0); opacity: 0.35; }
          40% { transform: translateY(-8px); opacity: 1; }
        }
        .dots > span { display: inline-block; width: 6px; height: 6px; margin: 0 4px; border-radius: 9999px; background: #374151; opacity: 0.35; }
        .dots > span:nth-child(1){ animation: dotBounce 0.8s infinite 0s; }
        .dots > span:nth-child(2){ animation: dotBounce 0.8s infinite 0.12s; }
        .dots > span:nth-child(3){ animation: dotBounce 0.8s infinite 0.24s; }

        /* subtle glow for the ring */
        .ring-glow { filter: drop-shadow(0 8px 18px rgba(99,102,241,0.12)); }
      `}</style>

      {/* Animated SVG - three rings + central icon */}
      <svg
        className="w-32 h-32 ring-glow"
        viewBox="0 0 120 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {/* Background circle */}
        <circle cx="60" cy="60" r="54" stroke="#eef2ff" strokeWidth="12" />

        {/* Slow rotating outer arc */}
        <g transform="translate(60 60)">
          <g>
            <path
              d="M0,-54 A54,54 0 0,1 48.5,-20"
              stroke="#6366f1"
              strokeWidth="6"
              strokeLinecap="round"
              fill="none"
              strokeDasharray="80"
            >
              <animateTransform
                attributeName="transform"
                attributeType="XML"
                type="rotate"
                from="0"
                to="360"
                dur="6s"
                repeatCount="indefinite"
              />
            </path>
          </g>
        </g>

        {/* Middle alternating arc (faster) */}
        <g transform="translate(60 60)">
          <path
            d="M34,-40 A46,46 0 0,1 46,-10"
            stroke="#06b6d4"
            strokeWidth="4"
            strokeLinecap="round"
            fill="none"
            strokeDasharray="60"
            transform="rotate(0)"
          >
            <animateTransform
              attributeName="transform"
              attributeType="XML"
              type="rotate"
              from="360"
              to="0"
              dur="3s"
              repeatCount="indefinite"
            />
          </path>
        </g>

        {/* Inner pulsing arc */}
        <g transform="translate(60 60)">
          <path
            d="M20,-32 A36,36 0 0,1 34,-8"
            stroke="#f59e0b"
            strokeWidth="3"
            strokeLinecap="round"
            fill="none"
            strokeDasharray="40"
            opacity="0.95"
          >
            <animate
              attributeName="opacity"
              values="0.35;1;0.35"
              dur="1.6s"
              repeatCount="indefinite"
            />
            <animateTransform
              attributeName="transform"
              attributeType="XML"
              type="rotate"
              from="0"
              to="360"
              dur="2.4s"
              repeatCount="indefinite"
            />
          </path>
        </g>

        {/* Center icon - document with magnifier (static) */}
        <g transform="translate(60 60)">
          <rect x="-14" y="-18" width="28" height="36" rx="3" fill="#fff" stroke="#e5e7eb" />
          <path d="M -6 -6 h10" stroke="#9ca3af" strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="12" cy="8" r="6" stroke="#9ca3af" strokeWidth="2" fill="rgba(255,255,255,0.02)" />
          <path d="M16 12 l4 4" stroke="#9ca3af" strokeWidth="1.6" strokeLinecap="round" />
        </g>
      </svg>

      {/* Copy + animated dots */}
      <div className="text-center">
        <div className="text-sm text-gray-600 font-medium">Analyzing resume</div>
        <div className="dots mt-2 flex items-center justify-center" aria-hidden="true">
          <span></span><span></span><span></span>
        </div>
        <div className="mt-2 text-xs text-gray-400">This may take a few seconds — optimizing for accuracy.</div>
      </div>
    </div>
  );
}
 