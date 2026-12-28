// ============================================================================
// Page and view transitions on the browser's own View Transitions API.
// Where the API is missing, or motion is reduced, the change just happens.
// ============================================================================
import { DUR } from "./motion";
import { prefersReduced } from "./scroll";

type VTDocument = Document & {
  startViewTransition?: (update: () => void | Promise<void>) => { finished: Promise<void> };
};

let settle: (() => void) | null = null;

/** Called by MotionRoot when the new route has rendered. */
export function routeRendered() {
  settle?.();
  settle = null;
}

export function viewTransition(update: () => void | Promise<void>, done?: () => void) {
  const doc = document as VTDocument;
  if (!doc.startViewTransition || prefersReduced()) {
    void update();
    done?.();
    return;
  }
  doc
    .startViewTransition(update)
    .finished.catch(() => {})
    .finally(() => done?.());
}

/** Runs a client navigation inside a view transition. */
export function navigateWithTransition(navigate: () => void, done?: () => void) {
  viewTransition(
    () =>
      new Promise<void>((resolve) => {
        settle = resolve;
        // Never hold a frozen frame if a route is slow to arrive.
        window.setTimeout(resolve, DUR.slow * 1000);
        navigate();
      }),
    done
  );
}
