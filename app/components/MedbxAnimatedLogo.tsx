interface MedbxAnimatedLogoProps {
  className?: string;
}

export default function MedbxAnimatedLogo({
  className = "w-[260px] sm:w-[320px] md:w-[360px] h-auto",
}: MedbxAnimatedLogoProps) {
  return (
    <svg
      viewBox="0 0 420 156"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="MEDBX Forum"
    >
      <defs>
        <linearGradient
          id="medbx-cyan-grad"
          x1="0%"
          y1="0%"
          x2="100%"
          y2="100%"
        >
          <stop offset="0%" stopColor="#87f3ff" />
          <stop offset="52%" stopColor="#59d8e5" />
          <stop offset="100%" stopColor="#008996" />
        </linearGradient>

        <linearGradient
          id="medbx-ecg-grad-left"
          x1="100%"
          y1="50%"
          x2="0%"
          y2="50%"
        >
          <stop offset="0%" stopColor="#87f3ff" />
          <stop offset="65%" stopColor="#59d8e5" />
          <stop offset="100%" stopColor="#59d8e5" stopOpacity="0.35" />
        </linearGradient>

        <linearGradient
          id="medbx-ecg-grad-right"
          x1="0%"
          y1="50%"
          x2="100%"
          y2="50%"
        >
          <stop offset="0%" stopColor="#87f3ff" />
          <stop offset="65%" stopColor="#59d8e5" />
          <stop offset="100%" stopColor="#59d8e5" stopOpacity="0.35" />
        </linearGradient>

        <filter id="medbx-glow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="2.5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Top row: MEDBX wordmark */}
      <g>
        {/* M */}
        <path
          d="M18 82V20H29L50 56L71 20H82V82H71V38L53 68H47L29 38V82H18Z"
          fill="#FFFFFF"
          className="medbx-letter-reveal"
          style={{ animationDelay: "0ms" }}
        />

        {/* E (stylized clean horizontal bars matching brand mark) */}
        <g
          className="medbx-letter-reveal"
          style={{ animationDelay: "70ms" }}
        >
          <rect x="112" y="20" width="46" height="9" rx="1" fill="#FFFFFF" />
          <rect x="112" y="46.5" width="38" height="9" rx="1" fill="#FFFFFF" />
          <rect x="112" y="73" width="46" height="9" rx="1" fill="#FFFFFF" />
          <rect x="112" y="20" width="9" height="62" rx="1" fill="#FFFFFF" />
        </g>

        {/* D */}
        <path
          d="M184 20H210C230 20 242 32.5 242 51C242 69.5 230 82 210 82H184V20ZM194 29V73H209C223 73 231.5 64.5 231.5 51C231.5 37.5 223 29 209 29H194Z"
          fill="#FFFFFF"
          className="medbx-letter-reveal"
          style={{ animationDelay: "140ms" }}
        />

        {/* B (cyan/teal brand accent) */}
        <path
          d="M266 20H293C307.5 20 315.5 27 315.5 36.8C315.5 43.2 311.8 47.6 305.8 49.4C313.2 51.3 317.8 56.5 317.8 64C317.8 74.8 309 82 294 82H266V20ZM276 28.5V46H292C300.5 46 305.2 42.8 305.2 37.2C305.2 31.5 300.5 28.5 292 28.5H276ZM276 54V73.5H293.5C302.5 73.5 307.5 70.1 307.5 63.7C307.5 57.3 302.5 54 293.5 54H276Z"
          fill="url(#medbx-cyan-grad)"
          className="medbx-letter-reveal"
          style={{ animationDelay: "210ms" }}
        />

        {/* Stylized human-figure X */}
        <g
          className="medbx-letter-reveal"
          style={{ animationDelay: "280ms" }}
        >
          {/* Floating head */}
          <circle cx="366" cy="21" r="10.5" fill="url(#medbx-cyan-grad)" />
          {/* Arms & legs swept X */}
          <path
            d="M328 11C342 22 355 34 366 49C377 34 390 22 404 11C394 27 383 41 373 53C382 63 390 73 398 82H381C375.5 75.5 370.5 69 366 62.5C361.5 69 356.5 75.5 351 82H334C342 73 350 63 359 53C349 41 338 27 328 11Z"
            fill="url(#medbx-cyan-grad)"
          />
        </g>
      </g>

      {/* Bottom row: ECG pulse lines + FORUM */}
      <g>
        {/* Left ECG line (draws outward from center toward left) */}
        <path
          d="M140 124H96L91 129L85 114L75 144L64 98L56 127L51 119L46 124H12"
          stroke="url(#medbx-ecg-grad-left)"
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          filter="url(#medbx-glow)"
          className="medbx-ecg-draw"
          style={{ animationDelay: "360ms" }}
        />

        {/* FORUM text */}
        <text
          x="210"
          y="131"
          textAnchor="middle"
          fill="#E5FAFD"
          fontSize="21"
          fontWeight="500"
          letterSpacing="0.42em"
          fontFamily="var(--font-sans), sans-serif"
          className="medbx-forum-reveal"
        >
          FORUM
        </text>

        {/* Right ECG line (draws outward from center toward right) */}
        <path
          d="M280 124H324L329 119L334 127L342 98L353 144L363 114L369 129L374 124H408"
          stroke="url(#medbx-ecg-grad-right)"
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          filter="url(#medbx-glow)"
          className="medbx-ecg-draw"
          style={{ animationDelay: "360ms" }}
        />
      </g>
    </svg>
  );
}
