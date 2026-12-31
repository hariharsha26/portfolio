// Monochrome embossed tool marks around the portrait.
export function Badges(){
  return <div className="badges" aria-hidden="true">
    <span className="badge python" title="Python">
      <svg viewBox="0 0 32 32" fill="currentColor">
        <path fillRule="evenodd" d="M8.5 8V5.6C8.5.3 23.5.3 23.5 5.6v6c0 2-1.6 3.6-3.6 3.6h-7.8c-3 0-5 2.1-5 5V23H5c-5.2 0-5.2-13.5 0-13.5h11V8Zm4-4a1.4 1.4 0 1 0 0 2.8 1.4 1.4 0 1 0 0-2.8"/>
        <path transform="rotate(180 16 16)" fillRule="evenodd" d="M8.5 8V5.6C8.5.3 23.5.3 23.5 5.6v6c0 2-1.6 3.6-3.6 3.6h-7.8c-3 0-5 2.1-5 5V23H5c-5.2 0-5.2-13.5 0-13.5h11V8Zm4-4a1.4 1.4 0 1 0 0 2.8 1.4 1.4 0 1 0 0-2.8"/>
      </svg>
    </span>
    <span className="badge sql">SQL</span>
    <span className="badge bi" title="Power BI"><svg viewBox="0 0 30 32" fill="currentColor">
      <rect x="2" y="17" width="8" height="13" rx="1.6"/><rect x="11" y="10" width="8" height="20" rx="1.6"/><rect x="20" y="2" width="8" height="28" rx="1.6"/>
    </svg></span>
  </div>
}
