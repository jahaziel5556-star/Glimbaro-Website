/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import { Faq } from "@/components/Faq";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { AirConditioningIcon, ArrowIcon, FridgeIcon, MapPinIcon, MicrowaveIcon, PalmIcon, TvIcon, WhatsAppIcon, WifiIcon } from "@/components/Icons";
import { SmoothLink } from "@/components/SmoothLink";

export const metadata: Metadata = {
  title: "Guest House in Basseterre, St. Kitts",
  description: "Simple, comfortable guest-house rooms and apartments on Cayon Street in Basseterre, St. Kitts. Enquire directly on WhatsApp.",
};

const roomTypes = [
  { title: "Single Room", label: "A simple space of your own", image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=85", message: "Single%20Room" },
  { title: "Double Room", label: "Comfort made for two", image: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1200&q=85", message: "Double%20Room" },
  { title: "Patio Room", label: "Step outside and slow down", image: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=85", message: "Patio%20Room" },
  { title: "Apartment", label: "More room for a longer stay", image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=85", message: "Apartment" },
];

const directions = "https://maps.app.goo.gl/dkVjtrTiGmekdfyz7";

export default function GuestHousePage() {
  return (
    <main className="site-shell guest-page">
      <Header />

      <section className="guest-hero">
        <div className="guest-hero-main page-enter">
          <SmoothLink className="back-link" href="/"><ArrowIcon /> Back to Glimbaro</SmoothLink>
          <p className="eyebrow"><span /> Guest House · Basseterre</p>
          <h1>Stay close.<br /><em>Feel at ease.</em></h1>
          <p>A straightforward, comfortable place to stay in the heart of Basseterre—with the essentials covered.</p>
          <div className="hero-actions">
            <a className="button button-green" href="https://wa.me/18696630777?text=Hello%20Glimbaro%2C%20I%27d%20like%20to%20ask%20about%20a%20guest-house%20stay." target="_blank" rel="noreferrer"><WhatsAppIcon /> Ask about a stay</a>
            <a className="button button-outline" href="#rooms">View rooms <ArrowIcon /></a>
          </div>
        </div>
        <div className="guest-hero-image">
          <img src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1600&q=88" alt="Representative bright and comfortable guest-house interior" />
          <span className="image-note">Representative imagery</span>
        </div>
        <div className="location-card"><MapPinIcon /><div><span>Find us on</span><strong>Cayon Street</strong><small>Basseterre, St. Kitts</small></div><a href={directions} target="_blank" rel="noreferrer" aria-label="Open directions to Cayon Street"><ArrowIcon /></a></div>
      </section>

      <section className="guest-facts">
        <div><span>Check-in</span><strong>3:00 PM</strong></div><i />
        <div><span>Check-out</span><strong>1:00 PM</strong></div><i />
        <div><span>Stay types</span><strong>Rooms &amp; apartments</strong></div><i />
        <div><span>Rates</span><strong>Confirmed directly</strong></div>
      </section>

      <section className="section rooms-section" id="rooms">
        <div className="section-header">
          <div><div className="section-kicker"><span>01</span> Choose your stay</div><h2>Room to settle in.<br /><em>Your way.</em></h2></div>
          <p>From a simple single room to an apartment with more breathing space, choose what fits and message us for availability.</p>
        </div>
        <div className="rooms-grid">
          {roomTypes.map((room, index) => (
            <article className="room-card" key={room.title}>
              <div className="room-image"><img src={room.image} alt={`Representative ${room.title.toLowerCase()} interior`} /><span>0{index + 1}</span></div>
              <div className="room-copy"><div><p>{room.label}</p><h3>{room.title}</h3></div><div className="room-rate"><span>From</span><strong>EC$—</strong><small>/ night</small></div></div>
              <a href={`https://wa.me/18696630777?text=Hello%20Glimbaro%2C%20I%27m%20interested%20in%20the%20${room.message}.%20Could%20you%20confirm%20availability%20and%20the%20current%20rate%3F`} target="_blank" rel="noreferrer">Ask about this stay <ArrowIcon /></a>
            </article>
          ))}
        </div>
        <p className="disclosure">Representative imagery—contact us for current room photos. Rates and availability are confirmed directly by Glimbaro.</p>
      </section>

      <section className="amenities-section">
        <div className="amenities-copy">
          <div className="section-kicker light"><span>02</span> The essentials</div>
          <h2>Simple comfort.<br /><em>Done right.</em></h2>
          <p>Everything you need to settle in, recharge, and get on with your time in Basseterre.</p>
        </div>
        <div className="amenities-grid">
          <article><WifiIcon /><span>01</span><h3>Wi-Fi</h3></article>
          <article><TvIcon /><span>02</span><h3>Smart TV</h3></article>
          <article><FridgeIcon /><span>03</span><h3>Mini fridge</h3></article>
          <article><MicrowaveIcon /><span>04</span><h3>Microwave</h3></article>
          <article><AirConditioningIcon /><span>05</span><h3>Air conditioning</h3></article>
        </div>
      </section>

      <section className="section location-section">
        <div className="location-visual">
          <div className="map-grid" aria-hidden="true"><span className="road road-a" /><span className="road road-b" /><span className="road road-c" /><i><MapPinIcon /></i></div>
          <div className="map-label"><span>17.300° N · 62.733° W</span><strong>BASSETERRE</strong></div>
        </div>
        <div className="location-copy">
          <div className="section-kicker"><span>03</span> Central Basseterre</div>
          <h2>Close to where<br /><em>you need to be.</em></h2>
          <p>Find Glimbaro Guest House on Cayon Street in Basseterre, St. Kitts. Open the map for directions from your current location.</p>
          <a className="button button-green" href={directions} target="_blank" rel="noreferrer"><MapPinIcon /> Get directions</a>
        </div>
      </section>

      <section className="section faq-section guest-faq">
        <div className="section-header"><div><div className="section-kicker"><span>04</span> Before you arrive</div><h2>Good to<br /><em>know.</em></h2></div></div>
        <Faq items={[
          { question: "What time is check-in and check-out?", answer: "Check-in begins at 3:00 PM and check-out is at 1:00 PM." },
          { question: "How do I check availability?", answer: "Message Glimbaro on WhatsApp at +1 869 663 0777 and include your preferred room type, arrival date, departure date, and number of guests." },
          { question: "Are the prices shown final?", answer: "No. The EC-dollar amounts shown are placeholders. Glimbaro will confirm the current rate and availability directly before your stay." },
          { question: "Are these photos of the actual rooms?", answer: "The current images are representative. Contact Glimbaro on WhatsApp for current room photos and details before confirming your stay." },
        ]} />
      </section>

      <section className="cta-banner cta-guest">
        <PalmIcon /><p>Your Basseterre stay starts here.</p><h2>Let&apos;s find your<br /><em>room.</em></h2>
        <a className="button button-dark" href="https://wa.me/18696630777?text=Hello%20Glimbaro%2C%20I%27d%20like%20to%20check%20guest-house%20availability.%20My%20dates%20are%3A%20" target="_blank" rel="noreferrer"><WhatsAppIcon /> Check availability</a>
      </section>

      <Footer />
    </main>
  );
}
