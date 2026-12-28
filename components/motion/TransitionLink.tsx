"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import type { ComponentProps, MouseEvent } from "react";
import { scrollToTarget } from "@/lib/scroll";
import { navigateWithTransition } from "@/lib/transition";

type Props = Omit<ComponentProps<typeof Link>, "href"> & {
  href: string;
  /** Names the closest [data-vt-scope]'s [data-vt] element for a shared move. */
  shared?: string;
};

/** A normal Next link whose navigation runs inside a view transition. */
export default function TransitionLink({ href, shared, onClick, ...rest }: Props) {
  const router = useRouter();
  const handle = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    // Already here: go to the top instead of waiting for a route change.
    if (href === window.location.pathname) {
      e.preventDefault();
      scrollToTarget(0);
      return;
    }
    if (!("startViewTransition" in document)) return;
    e.preventDefault();
    const media = shared
      ? e.currentTarget.closest("[data-vt-scope]")?.querySelector<HTMLElement>("[data-vt]")
      : null;
    if (media && shared) media.style.viewTransitionName = shared;
    navigateWithTransition(
      () => router.push(href),
      () => {
        if (media) media.style.viewTransitionName = "";
      }
    );
  };
  return <Link href={href} onClick={handle} {...rest} />;
}
