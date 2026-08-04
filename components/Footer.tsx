/* eslint-disable @next/next/no-img-element */
import { ArrowIcon, PhoneIcon, WhatsAppIcon } from "./Icons";
import { SmoothLink } from "./SmoothLink";

const location = "https://maps.app.goo.gl/dkVjtrTiGmekdfyz7";

export function Footer() {
  const assetBase = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  return (
    <footer className="site-footer">
      <div className="footer-top">
        <div className="footer-brand">
          <img src={`${assetBase}/glimbaro-logo-dark.svg?v=2`} alt="Glimbaro Pest Control" />
        </div>
        <p>Care, comfort &amp; protection<br />across St. Kitts &amp; Nevis.</p>
        <a className="footer-phone" href="tel:+18694652935"><PhoneIcon /> (869) 465-2935</a>
      </div>
      <div className="footer-links">
        <div><span>Explore</span><SmoothLink href="/">Home</SmoothLink><SmoothLink href="/pest-control">Pest Control</SmoothLink><SmoothLink href="/guest-house">Guest House</SmoothLink></div>
        <div><span>Visit</span><a href={location} target="_blank" rel="noreferrer">Cayon Street<br />Basseterre, St. Kitts</a></div>
        <div><span>Talk to us</span><a href="tel:+18694652935">Call Glimbaro</a><a href="https://wa.me/18696630777?text=Hello%20Glimbaro%20International%2C%20I%27d%20like%20some%20information." target="_blank" rel="noreferrer">WhatsApp us <ArrowIcon /></a></div>
      </div>
      <div className="footer-bottom"><span>© {new Date().getFullYear()} Glimbaro International</span><span>Serving the Federation since 1985</span></div>
      <a className="floating-whatsapp" href="https://wa.me/18696630777?text=Hello%20Glimbaro%20International%2C%20I%27d%20like%20some%20information." target="_blank" rel="noreferrer" aria-label="Chat with Glimbaro on WhatsApp"><WhatsAppIcon /></a>
    </footer>
  );
}
