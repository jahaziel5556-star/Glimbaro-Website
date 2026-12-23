"use client";
/* eslint-disable @next/next/no-img-element */

import { useState } from "react";
import { PhoneIcon, WhatsAppIcon } from "./Icons";
import { SmoothLink } from "./SmoothLink";

export function Header({ variant }: { variant: "home" | "pest" | "guest" }) {
  const [open, setOpen] = useState(false);
  const assetBase = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  const whatsapp = "https://wa.me/18696630777?text=Hello%20Glimbaro%20International%2C%20I%27d%20like%20some%20information.";

  return (
    <header className={`site-header header-${variant}`}>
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
        <SmoothLink className="nav-service" href="/pest-control" aria-current={variant === "pest" ? "page" : undefined} onClick={() => setOpen(false)}>
          Pest Control
        </SmoothLink>
        <SmoothLink className="nav-service" href="/guest-house" aria-current={variant === "guest" ? "page" : undefined} onClick={() => setOpen(false)}>
          Guest House
        </SmoothLink>
        <a className="nav-phone" href="tel:+18694652935"><PhoneIcon /> <span>(869) 465-2935</span></a>
        <a className="nav-whatsapp" href={whatsapp} target="_blank" rel="noreferrer"><WhatsAppIcon /> <span>WhatsApp</span></a>
      </nav>
    </header>
  );
}
