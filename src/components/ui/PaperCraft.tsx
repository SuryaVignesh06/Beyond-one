/** Folded paper illustrations live in the margins of the opening spread. */
export function PaperCraft() {
  return (
    <div className="paper-craft" aria-hidden="true">
      <svg viewBox="0 0 330 300" className="paper-flight" focusable="false">
        <path
          className="paper-trail"
          d="M-6 257C80 273 154 185 112 183S91 258 168 149"
        />
        <g className="fold" transform="translate(135 55) rotate(-12 60 50)">
          <path fill="currentColor" d="M0 32 123 3 56 60Z" />
          <path className="facet-light" d="M0 32 123 3 45 46Z" />
          <path className="facet-deep" d="M45 46 123 3 48 85Z" />
          <path className="facet-back" d="M48 85 56 54 75 64Z" />
          <path fill="currentColor" d="M56 54 123 3 93 93Z" />
          <path className="facet-mid" d="M56 54 123 3 76 75Z" />
        </g>
      </svg>
      <svg viewBox="0 0 330 300" className="paper-crane" focusable="false">
        <path
          className="paper-trail"
          d="M354 30C261 -3 235 120 278 98S258 15 168 125"
        />
        <g className="fold" transform="translate(50 88) rotate(9 75 60)">
          <path className="facet-deep" d="M60 78 45 12 97 63Z" />
          <path className="facet-mid" d="M45 12 76 71 60 78Z" />
          <path fill="currentColor" d="M76 78 155 37 101 88Z" />
          <path className="facet-back" d="M75 79 155 37 97 77Z" />
          <path className="facet-deep" d="M25 57 0 73 19 52Z" />
          <path fill="currentColor" d="M19 52 33 54 81 99 52 91Z" />
          <path className="facet-light" d="M19 52 33 54 55 78Z" />
          <path className="facet-back" d="M52 91 65 67 109 77 77 104Z" />
          <path fill="currentColor" d="M49 81 132 0 96 78 77 104Z" />
          <path className="facet-light" d="M49 81 132 0 77 82Z" />
          <path className="facet-mid" d="M77 82 132 0 96 78Z" />
        </g>
      </svg>
    </div>
  );
}
