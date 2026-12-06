/**
 * GymAddicts mark: a bumper plate bent into a "G". Inside it stands an "A" whose crossbar
 * runs out through the G's opening as a loaded barbell. G + A, plate + bar, in one shape.
 */
export function LogoMark({ size = 36, animated = false, className = '' }) {
  return (
    <svg className={'ga-mark' + (animated ? ' ga-anim' : '') + (className ? ' ' + className : '')} width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      <path className="ga-g" d="M51.8 19.6A24 24 0 1 0 56 37.5" fill="none" stroke="#ff5b3a" strokeWidth="8.5" strokeLinecap="round" />
      <path className="ga-a" d="M19.5 45L30 19l10.5 26" fill="none" stroke="#f4efe6" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
      <g className="ga-bar">
        <rect x="22" y="33" width="31" height="5" rx="2.5" fill="#f4efe6" />
        <rect x="47" y="27.5" width="5" height="16" rx="2" fill="#ffcf5c" />
        <rect x="53" y="29.5" width="5" height="12" rx="2" fill="#ffcf5c" />
      </g>
    </svg>
  );
}

export function Wordmark({ className = '' }) {
  return <span className={'ga-word ' + className}>GYM<b>ADDICTS</b></span>;
}

export default function Logo({ size = 34 }) {
  return <span className="ga-logo"><LogoMark size={size} /><Wordmark /></span>;
}
