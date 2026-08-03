"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import type { ComponentProps, MouseEvent } from "react";

type SmoothLinkProps = Omit<ComponentProps<typeof Link>, "href"> & { href: string };

export function SmoothLink({ href, onClick, ...props }: SmoothLinkProps) {
  const router = useRouter();

  function navigate(event: MouseEvent<HTMLAnchorElement>) {
    onClick?.(event);
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    const doc = document as Document & {
      startViewTransition?: (callback: () => void) => { finished: Promise<void> };
    };

    if (!doc.startViewTransition || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    event.preventDefault();
    document.documentElement.classList.add("route-transitioning");
    const transition = doc.startViewTransition(() => router.push(href));
    transition.finished.finally(() => document.documentElement.classList.remove("route-transitioning"));
  }

  return <Link href={href} onClick={navigate} {...props} />;
}
