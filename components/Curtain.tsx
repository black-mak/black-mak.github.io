import { MARK_D, MARK_VIEWBOX } from "./BrandMark";

/**
 * The opening: the monogram cuts in, then the curtain lifts along the same
 * 45 degree edge. Under 0.9 s, once per session, pure CSS over a page that has
 * already painted. The boot script in the layout decides if it plays.
 */
export default function Curtain() {
  return (
    <div className="curtain" aria-hidden="true">
      <svg viewBox={MARK_VIEWBOX}>
        <path d={MARK_D} fill="currentColor" fillRule="evenodd" clipRule="evenodd" />
      </svg>
    </div>
  );
}
