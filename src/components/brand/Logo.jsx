/**
 * GymAddicts mark: an iris tile holding a dumbbell whose bar is a heartbeat.
 * Iron on both sides, a pulse in the middle: training that turns into a habit you can't quit.
 * Brand palette: graphite #0b0d10 · chalk #f1f0ec · iris #5d63f5 (light iris #7d83ff) · mint #2fd6a6 (sparingly)
 */
export function LogoMark({ size = 36, animated = false, className = '' }) {
  return (
    <svg className={'ga-mark' + (animated ? ' ga-anim' : '') + (className ? ' ' + className : '')} width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      <rect className="ga-g" x="2" y="2" width="60" height="60" rx="18" fill="#5d63f5" />
      <g className="ga-pl">
        <rect x="9" y="22" width="6" height="20" rx="3" fill="#f1f0ec" />
        <rect x="16" y="16" width="7.5" height="32" rx="3.5" fill="#f1f0ec" />
      </g>
      <g className="ga-pr">
        <rect x="40.5" y="16" width="7.5" height="32" rx="3.5" fill="#f1f0ec" />
        <rect x="49" y="22" width="6" height="20" rx="3" fill="#f1f0ec" />
      </g>
      <path className="ga-a" pathLength="1" d="M23.5 32h3.2l2.4-6.5 3.8 13 2.6-8.5 1.4 2H40.5" fill="none" stroke="#2fd6a6" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Wordmark({ className = '' }) {
  return <span className={'ga-word ' + className}>GYM<b>ADDICTS</b></span>;
}

export default function Logo({ size = 34 }) {
  return <span className="ga-logo"><LogoMark size={size} /><Wordmark /></span>;
}
