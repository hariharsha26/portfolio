// The portrait sits between two pieces of one path. The lower section tapers
// to the same width and x-coordinate as the results reveal.
export function BackRibbon(){
  return <svg className="ribbon back" viewBox="0 0 1440 810" preserveAspectRatio="none" aria-hidden="true">
    <defs>
      <linearGradient id="loop" x1="0" x2="1" y1="0" y2="0">
        <stop stopColor="#680018"/><stop offset=".4" stopColor="#d20936"/><stop offset=".69" stopColor="#ff3054"/>
        <stop offset=".86" stopColor="#a70229"/><stop offset="1" stopColor="#610017"/>
      </linearGradient>
      <linearGradient id="fold" x1="0" x2="1" y1="0" y2=".16">
        <stop stopColor="#720015"/><stop offset=".12" stopColor="#e61243"/><stop offset=".32" stopColor="#7e0017"/>
        <stop offset=".65" stopColor="#42000d"/><stop offset=".92" stopColor="#e2173c"/><stop offset="1" stopColor="#990023"/>
      </linearGradient>
      <pattern id="threads" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(-30)">
        <path stroke="#fff8e8" strokeWidth=".65" opacity=".12" d="M0 0H4M0 2H4"/>
        <path stroke="black" strokeWidth=".8" opacity=".12" d="M0 1H4M0 3H4"/>
      </pattern>
      <path id="rear" d="M912 470C1230 391 1327 239 1340 362L1352 445C1332 371 1117 533 938 550Z"/>
      <path id="turn" d="M1340 362C1331 454 955 340 725 413C599 453 551 515 562 591L663 571C667 545 704 524 760 516C1042 478 1374 573 1352 445Z"/>
    </defs>
    <use href="#rear" fill="url(#loop)"/><use href="#rear" fill="url(#threads)"/>
    <use href="#turn" fill="url(#fold)"/><use href="#turn" fill="url(#threads)"/>
  </svg>
}

export function FrontRibbon(){
  return <svg className="ribbon front" viewBox="0 0 1440 1134" preserveAspectRatio="none" aria-hidden="true">
    <defs>
      <linearGradient id="silk" x1="0" x2="1" y1="0" y2=".06">
        <stop stopColor="#80001a"/><stop offset=".09" stopColor="#e20b37"/><stop offset=".19" stopColor="#fa365b"/>
        <stop offset=".34" stopColor="#bd0026"/><stop offset=".48" stopColor="#860016"/>
        <stop offset=".65" stopColor="#d50030"/><stop offset=".8" stopColor="#fb234b"/>
        <stop offset=".92" stopColor="#b30022"/><stop offset="1" stopColor="#650016"/>
      </linearGradient>
      <linearGradient id="lining" x1="0" y1=".05" x2=".02" y2="1">
        <stop stopColor="#44000a" stopOpacity=".5"/><stop offset=".4" stopColor="#ed0029" stopOpacity="0"/>
        <stop offset=".7" stopColor="#ff879d" stopOpacity=".16"/><stop offset="1" stopColor="#530014" stopOpacity=".42"/>
      </linearGradient>
      <linearGradient id="tailColor">
        <stop stopColor="#c80d35"/><stop offset=".4" stopColor="#dc0b3a"/><stop offset=".76" stopColor="#970025"/>
        <stop offset=".92" stopColor="#ef173c"/><stop offset="1" stopColor="#700018"/>
      </linearGradient>
      <path id="sash" d="M562 591C552 532 630 478 672 465C625 539 703 656 894 661C1070 666 1285 570 1373 696C1432 781 1357 899 1268 917C1405 716 1244 729 1042 769C823 813 600 766 562 591Z"/>
      <path id="taper" d="M1042 769C1237 733 1375 728 1268 843C1125 984 593 767 204 940C118 978 74 1047 74 1134H98C98 1051 145 986 228 958C643 818 1120 1082 1335 883C1435 786 1356 647 1042 769Z"/>
      <mask id="unroll" maskUnits="userSpaceOnUse" x="0" y="0" width="1440" height="1134">
        <path id="trail" fill="none" stroke="white" strokeWidth="130" d="M1290 745C1487 1098 587 799 216 950Q86 1000 86 1135" pathLength="1" strokeDasharray="1" strokeLinecap="round"/>
      </mask>
    </defs>
    <g mask="url(#unroll)">
      <use href="#taper" fill="url(#tailColor)"/>
      <use href="#taper" fill="url(#threads)"/>
    </g>
    <g className="sash">
      <use href="#sash" fill="url(#silk)" stroke="#d60833" strokeWidth="1"/>
      <use href="#sash" fill="url(#lining)"/>
      <use href="#sash" fill="url(#threads)"/>
    </g>
  </svg>
}
