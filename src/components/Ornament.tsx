interface OrnamentProps {
  className?: string;
  transparentBase?: boolean;
}

/**
 * Bespoke M & N wedding monogram crest inside a Mughal-inspired arch
 * and antique-gold botanical wreath.
 */
export function MonogramCrest({ className, transparentBase = false }: OrnamentProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 96 96"
      width="48"
      height="48"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="crestGold" x1="12" y1="8" x2="84" y2="88" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#E6C77E" />
          <stop offset="50%" stopColor="#C58A2C" />
          <stop offset="100%" stopColor="#946216" />
        </linearGradient>
        <radialGradient id="crestPaper" cx="50%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#FFFDF8" />
          <stop offset="100%" stopColor="#F2E6D3" />
        </radialGradient>
      </defs>

      {!transparentBase && (
        <circle cx="48" cy="48" r="44" fill="url(#crestPaper)" stroke="url(#crestGold)" strokeWidth="1.5" />
      )}
      <circle
        cx="48"
        cy="48"
        r="39.5"
        stroke="#651F2C"
        strokeOpacity={transparentBase ? '0.38' : '0.24'}
        strokeWidth={transparentBase ? '1.15' : '0.9'}
        strokeDasharray="2 2.5"
      />

      <path
        d="M25 72V44C25 30 35 20 48 16C61 20 71 30 71 44V72H25Z"
        stroke="url(#crestGold)"
        strokeWidth="1.35"
        fill="none"
      />

      <circle cx="48" cy="11.5" r="2.2" fill="#C58A2C" />
      <circle cx="40" cy="13.5" r="1.15" fill="#C58A2C" />
      <circle cx="56" cy="13.5" r="1.15" fill="#C58A2C" />

      <text
        x="34"
        y="55"
        textAnchor="middle"
        fontFamily="'Cormorant Garamond', Georgia, serif"
        fontSize="24"
        fontWeight="700"
        fill="#651F2C"
      >
        M
      </text>
      <text
        x="48"
        y="56"
        textAnchor="middle"
        fontFamily="'Cormorant Garamond', Georgia, serif"
        fontSize="16"
        fontStyle="italic"
        fontWeight="600"
        fill="#9C6A1B"
      >
        &amp;
      </text>
      <text
        x="62"
        y="55"
        textAnchor="middle"
        fontFamily="'Cormorant Garamond', Georgia, serif"
        fontSize="24"
        fontWeight="700"
        fill="#651F2C"
      >
        N
      </text>

      <path d="M48 77.5L51 80.5L48 83.5L45 80.5Z" fill="#C58A2C" />
    </svg>
  );
}

/**
 * Large architectural 12-petal sacred mandala filigree rotating gently
 * behind the hero arch and royal letter frame.
 */
export function MandalaFiligree({ className }: OrnamentProps) {
  const spokes = Array.from({ length: 12 }, (_, i) => i * 30);

  return (
    <svg
      className={className}
      viewBox="0 0 320 320"
      width="320"
      height="320"
      fill="none"
      aria-hidden="true"
    >
      <circle cx="160" cy="160" r="150" stroke="currentColor" strokeWidth="0.8" strokeDasharray="3 5" />
      <circle cx="160" cy="160" r="126" stroke="currentColor" strokeWidth="0.8" strokeOpacity="0.65" />
      <circle cx="160" cy="160" r="96" stroke="currentColor" strokeWidth="0.7" strokeDasharray="2 4" />
      <circle cx="160" cy="160" r="56" stroke="currentColor" strokeWidth="0.8" strokeOpacity="0.6" />
      {spokes.map((deg) => (
        <g key={deg} transform={`rotate(${deg} 160 160)`}>
          <path
            d="M160 18C171 42 171 70 160 94C149 70 149 42 160 18Z"
            stroke="currentColor"
            strokeWidth="0.85"
          />
          <path
            d="M160 96C166 112 166 130 160 144C154 130 154 112 160 96Z"
            stroke="currentColor"
            strokeWidth="0.75"
            strokeOpacity="0.7"
          />
          <circle cx="160" cy="11" r="2" fill="currentColor" />
        </g>
      ))}
    </svg>
  );
}

/**
 * Small restrained marigold bloom used as the signature accent
 * beside the sandstone arch and carried into dividers and the footer.
 */
export function MarigoldAccent({ className }: OrnamentProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 40 40"
      width="28"
      height="28"
      fill="none"
      aria-hidden="true"
    >
      <g stroke="currentColor" strokeWidth="1.25" strokeLinecap="round">
        <path d="M20 4c2.4 3.4 2.4 7.6 0 11-2.4-3.4-2.4-7.6 0-11Z" />
        <path d="M20 25c2.4 3.4 2.4 7.6 0 11-2.4-3.4-2.4-7.6 0-11Z" />
        <path d="M4 20c3.4-2.4 7.6-2.4 11 0-3.4 2.4-7.6 2.4-11 0Z" />
        <path d="M25 20c3.4-2.4 7.6-2.4 11 0-3.4 2.4-7.6 2.4-11 0Z" />
        <path d="M8.7 8.7c4.1.7 7.1 3.7 7.8 7.8-4.1-.7-7.1-3.7-7.8-7.8Z" />
        <path d="M23.5 23.5c4.1.7 7.1 3.7 7.8 7.8-4.1-.7-7.1-3.7-7.8-7.8Z" />
        <path d="M31.3 8.7c-.7 4.1-3.7 7.1-7.8 7.8.7-4.1 3.7-7.1 7.8-7.8Z" />
        <path d="M16.5 23.5c-.7 4.1-3.7 7.1-7.8 7.8.7-4.1 3.7-7.1 7.8-7.8Z" />
      </g>
      <circle cx="20" cy="20" r="2.5" fill="currentColor" />
    </svg>
  );
}

/**
 * Ceremonial brass diya icon with optional animated golden flame.
 */
export function DiyaLamp({
  className,
  lit = false,
}: OrnamentProps & { lit?: boolean }) {
  return (
    <svg
      className={className}
      viewBox="0 0 64 56"
      width="44"
      height="38"
      fill="none"
      aria-hidden="true"
    >
      {lit && (
        <g className="diya-flame-group">
          <circle cx="32" cy="18" r="13" fill="rgba(243, 213, 150, 0.28)" />
          <path
            d="M32 6C36 12 38 17 36.5 22C35.2 25.4 28.8 25.4 27.5 22C26 17 28 12 32 6Z"
            fill="#F5BE58"
          />
          <path
            d="M32 11C34.2 15 34.8 18.2 34 20.6C33.4 22.3 30.6 22.3 30 20.6C29.2 18.2 29.8 15 32 11Z"
            fill="#FFF7DF"
          />
        </g>
      )}
      <path
        d="M11 30C15 41 23 45 32 45C41 45 49 41 53 30C47 32.5 39.5 33.5 32 33.5C24.5 33.5 17 32.5 11 30Z"
        fill="#D6A146"
        stroke="#F3D596"
        strokeWidth="1.2"
      />
      <ellipse cx="32" cy="30.5" rx="20.5" ry="3.5" fill="#9E6C1D" stroke="#F3D596" strokeWidth="1" />
      <path d="M23 45H41L44 49H20L23 45Z" fill="#B57E28" />
    </svg>
  );
}

/**
 * Corner bracket flourish for framed wedding stationery cards.
 */
export function CornerFlourish({ className }: OrnamentProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 36 36"
      width="24"
      height="24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M3 22V7a4 4 0 0 1 4-4h15"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <path
        d="M8 15V9.5A1.5 1.5 0 0 1 9.5 8H15"
        stroke="currentColor"
        strokeWidth="1"
        strokeOpacity="0.65"
        strokeLinecap="round"
      />
      <circle cx="8" cy="8" r="1.5" fill="currentColor" />
    </svg>
  );
}

/**
 * Botanical vine stationery divider with marigold centerpiece.
 */
export function StationeryDivider({ className }: OrnamentProps) {
  return (
    <div className={`stationery-divider ${className ?? ''}`.trim()} aria-hidden="true">
      <span className="stationery-divider__rule" />
      <span className="stationery-divider__dot" />
      <MarigoldAccent className="stationery-divider__mark" />
      <span className="stationery-divider__dot" />
      <span className="stationery-divider__rule" />
    </div>
  );
}

/**
 * Subtle drifting marigold/rose petals for hero atmosphere.
 * Purely decorative (aria-hidden), animated only when reduced motion is off.
 */
export function FloatingPetals() {
  const petals = [
    { left: '12%', delay: '0s', duration: '14s', size: 14, color: '#D89B3C' },
    { left: '28%', delay: '-4s', duration: '17s', size: 11, color: '#A94452' },
    { left: '54%', delay: '-8s', duration: '15s', size: 13, color: '#E0AC52' },
    { left: '74%', delay: '-2s', duration: '18s', size: 12, color: '#C58A2C' },
    { left: '88%', delay: '-10s', duration: '16s', size: 10, color: '#9E3D4B' },
  ];

  return (
    <div className="floating-petals" aria-hidden="true">
      {petals.map((p, idx) => (
        <span
          key={idx}
          className="floating-petal"
          style={
            {
              '--petal-left': p.left,
              '--petal-delay': p.delay,
              '--petal-duration': p.duration,
              '--petal-size': `${p.size}px`,
              '--petal-color': p.color,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}
