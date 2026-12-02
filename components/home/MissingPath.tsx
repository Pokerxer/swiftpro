"use client";

import { useSyncExternalStore } from "react";

// The 404 page is prerendered once (as /_not-found), so the real path is only known in the browser.
// The server snapshot is a neutral placeholder, which avoids a hydration mismatch.
const subscribe = () => () => {};
const getSnapshot = () => window.location.pathname;
const getServerSnapshot = () => "…";

/** The path the visitor asked for, shown in the 404 terminal. Rendered as text, never as HTML. */
export default function MissingPath() {
  const path = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  return <>{path.length > 80 ? `${path.slice(0, 77)}…` : path}</>;
}
