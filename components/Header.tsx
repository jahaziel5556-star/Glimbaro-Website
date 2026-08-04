"use client";
/* eslint-disable @next/next/no-img-element */

import { usePathname } from "next/navigation";
import { useState } from "react";
import { PhoneIcon, WhatsAppIcon } from "./Icons";
import { SmoothLink } from "./SmoothLink";

export function Header({ variant = "default" }: { variant?: "home" | "default" }) {
  const [open, setOpen] = useState(false);
  const rawPathname = usePathname();
  const assetBase = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  const pathname = assetBase && rawPathname.startsWith(assetBase) ? rawPathname.slice(assetBase.length) || "/" : rawPathname;
  const guestTheme = pathname === "/guest-house";
  const whatsapp = "https://wa.me/18696630777?text=Hello%20Glimbaro%20International%2C%20I%27d%20like%20some%20information.";

  return (
    <header className={`site-header ${variant === "home" ? "header-home" : ""} ${guestTheme ? "header-guest" : "header-pest"}`}>
      <SmoothLink className="brand" href="/" aria-label="Glimbaro International home">
        <img
          className="brand-logo"
          src={`${assetBase}/glimbaro-logo-light.svg?v=2`}
          alt="Glimbaro Pest Control"
        />
      </SmoothLink>

      <button className="menu-toggle" aria-expanded={open} aria-controls="site-menu" onClick={() => setOpen(!open)}>
        <span className="sr-only">Toggle navigation</span><i /><i />
      </button>

      <nav id="site-menu" className={open ? "nav-open" : ""} aria-label="Main navigation">
        <SmoothLink className={`nav-service nav-pest ${pathname === "/pest-control" ? "active" : ""}`} href="/pest-control" onClick={() => setOpen(false)}><span className="service-dot pest-dot" aria-hidden="true" /> Pest control</SmoothLink>
        <SmoothLink className={`nav-service nav-guest ${pathname === "/guest-house" ? "active" : ""}`} href="/guest-house" onClick={() => setOpen(false)}><span className="service-dot guest-dot" aria-hidden="true" /> Guest house</SmoothLink>
        <a className="nav-phone" href="tel:+18694652935"><PhoneIcon /> <span>(869) 465-2935</span></a>
        <a className="nav-whatsapp" href={whatsapp} target="_blank" rel="noreferrer"><WhatsAppIcon /> <span>WhatsApp</span></a>
      </nav>
    </header>
  );
}
