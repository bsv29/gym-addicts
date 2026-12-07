/**
 * GymAddicts mark: a kettlebell whose body carries a heartbeat line.
 * Iron (the handle) + volt (the bell) + a pulse: training that becomes a habit you can't quit.
 * Brand palette: graphite #0b0d10 · chalk #eeebe3 · volt #c6f24e · steel #5c6b82
 */
export function LogoMark({ size = 36, animated = false, className = '' }) {
  return (
    <svg className={'ga-mark' + (animated ? ' ga-anim' : '') + (className ? ' ' + className : '')} width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      <path className="ga-g" pathLength="1" d="M18 31L16.2 19.5C15.4 14.6 18 11 23 11h18c5 0 7.6 3.6 6.8 8.5L46 31" fill="none" stroke="#eeebe3" strokeWidth="6" strokeLinecap="round" />
      <g className="ga-bar">
        <circle cx="32" cy="41" r="19" fill="#c6f24e" />
        <rect x="19" y="56" width="26" height="5" rx="2.5" fill="#c6f24e" />
      </g>
      <path className="ga-a" pathLength="1" d="M17 42h7l3.2-7.5 5.3 15 4.2-11.5 2.3 4H47" fill="none" stroke="#0b0d10" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Wordmark({ className = '' }) {
  return <span className={'ga-word ' + className}>GYM<b>ADDICTS</b></span>;
}

export default function Logo({ size = 34 }) {
  return <span className="ga-logo"><LogoMark size={size} /><Wordmark /></span>;
}
