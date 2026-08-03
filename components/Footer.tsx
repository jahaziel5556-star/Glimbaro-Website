import Link from "next/link";
import { ArrowIcon, PhoneIcon, WhatsAppIcon } from "./Icons";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-top">
        <div className="footer-brand">
          <span className="brand-mark">G</span>
          <div><strong>GLIMBARO</strong><small>INTERNATIONAL</small></div>
        </div>
        <p>Care, comfort &amp; protection<br />across St. Kitts &amp; Nevis.</p>
        <a className="footer-phone" href="tel:+18694652935"><PhoneIcon /> (869) 465-2935</a>
      </div>
      <div className="footer-links">
        <div><span>Explore</span><Link href="/">Home</Link><Link href="/pest-control">Pest Control</Link><Link href="/guest-house">Guest House</Link></div>
        <div><span>Visit</span><p>Cayon Street<br />Basseterre, St. Kitts</p></div>
        <div><span>Talk to us</span><a href="tel:+18694652935">Call Glimbaro</a><a href="https://wa.me/18696630777?text=Hello%20Glimbaro%20International%2C%20I%27d%20like%20some%20information." target="_blank" rel="noreferrer">WhatsApp us <ArrowIcon /></a></div>
      </div>
      <div className="footer-bottom"><span>© {new Date().getFullYear()} Glimbaro International</span><span>Serving the Federation since 1985</span></div>
      <a className="floating-whatsapp" href="https://wa.me/18696630777?text=Hello%20Glimbaro%20International%2C%20I%27d%20like%20some%20information." target="_blank" rel="noreferrer" aria-label="Chat with Glimbaro on WhatsApp"><WhatsAppIcon /></a>
    </footer>
  );
}
