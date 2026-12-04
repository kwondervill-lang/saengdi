const OFFICIAL_LOGO_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 980 280" width="980" height="280">
  <defs>
    <linearGradient id="saengdi-arrow-grad" x1="0%" y1="100%" x2="55%" y2="0%">
      <stop offset="0%" stop-color="#1d4ed8" />
      <stop offset="35%" stop-color="#0284c7" />
      <stop offset="70%" stop-color="#06b6d4" />
      <stop offset="100%" stop-color="#10b981" />
    </linearGradient>
    <linearGradient id="saengdi-leaf-grad" x1="0%" y1="100%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#06b6d4" />
      <stop offset="100%" stop-color="#10b981" />
    </linearGradient>
    <linearGradient id="saengdi-pill-blue" x1="0%" y1="100%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#1d4ed8" />
      <stop offset="100%" stop-color="#2563eb" />
    </linearGradient>
    <style>
      .navy-solid { fill: #0d2e6b; }
      .slogan-title { font-family: -apple-system, BlinkMacSystemFont, "Pretendard", "Apple SD Gothic Neo", "Malgun Gothic", "Noto Sans KR", sans-serif; font-weight: 900; fill: #0d2e6b; }
      .slogan-desc { font-family: -apple-system, BlinkMacSystemFont, "Pretendard", "Apple SD Gothic Neo", "Malgun Gothic", "Noto Sans KR", sans-serif; font-weight: 600; fill: #1e3a8a; letter-spacing: 0.28em; }
    </style>
  </defs>
  <g transform="translate(18, 14)">
    <rect x="34" y="66" width="24" height="92" rx="12" transform="rotate(-38 46 112)" fill="url(#saengdi-pill-blue)" />
    <g transform="translate(138, 58)">
      <line x1="-42" y1="52" x2="8" y2="-12" stroke="url(#saengdi-arrow-grad)" stroke-width="26" stroke-linecap="round" />
      <path d="M 8 -12 L -12 -16 L 24 -32 L 26 2 Z" fill="url(#saengdi-arrow-grad)" stroke="url(#saengdi-arrow-grad)" stroke-width="8" stroke-linejoin="round" />
    </g>
    <rect x="88" y="96" width="22" height="30" rx="10" fill="url(#saengdi-pill-blue)" />
    <circle cx="94" cy="186" r="40" stroke="#0d2e6b" stroke-width="26" fill="none" />
    <rect x="168" y="44" width="24" height="186" rx="12" class="navy-solid" />
    <g transform="translate(224, 62)">
      <rect x="0" y="0" width="86" height="24" rx="11" class="navy-solid" />
      <rect x="0" y="0" width="24" height="168" rx="11" class="navy-solid" />
      <rect x="0" y="144" width="86" height="24" rx="11" class="navy-solid" />
    </g>
    <g transform="translate(340, 62)">
      <path d="M 0 0 L 20 -22 C 23 -25, 32 -24, 34 -17 L 34 26 Z" fill="url(#saengdi-leaf-grad)" />
      <rect x="10" y="30" width="24" height="138" rx="12" class="navy-solid" />
    </g>
  </g>
  <g transform="translate(425, 146)">
    <text x="0" y="0" font-size="52" class="slogan-title" letter-spacing="-0.03em">학생부를 디자인하다</text>
    <text x="4" y="52" font-size="22" class="slogan-desc">AI 기반 학생부 디자인 플랫폼</text>
  </g>
</svg>`;

/**
 * Embedded data URI so the logo never exposes a server asset path or hosting domain.
 */
export const OFFICIAL_LOGO_DATA_URI = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(OFFICIAL_LOGO_SVG)}`;
